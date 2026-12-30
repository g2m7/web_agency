export const DEFAULT_CDP_URL = process.env.CHROME_CDP_URL || "http://127.0.0.1:19222";

export interface PageExtract {
  ok: boolean;
  url: string;
  title: string;
  text: string;
  emails: string[];
  links: Array<{ text: string; href: string }>;
  blockedReason?: string;
}

interface TargetInfo {
  targetId: string;
  type: string;
  title: string;
  url: string;
}

export class CdpClient {
  private ws: WebSocket;
  private nextId = 1;
  private pending = new Map<
    number,
    { resolve: (val: unknown) => void; reject: (err: Error) => void }
  >();

  private constructor(ws: WebSocket) {
    this.ws = ws;
    this.ws.onmessage = (event) => {
      const msg = JSON.parse(String(event.data)) as {
        id?: number;
        result?: unknown;
        error?: { message?: string };
      };
      if (typeof msg.id === "number") {
        const entry = this.pending.get(msg.id);
        if (entry) {
          this.pending.delete(msg.id);
          if (msg.error) {
            entry.reject(new Error(msg.error.message || "CDP command failed"));
          } else {
            entry.resolve(msg.result);
          }
        }
      }
    };
  }

  static async connect(cdpUrl = DEFAULT_CDP_URL): Promise<CdpClient> {
    const res = await fetch(`${cdpUrl}/json/version`).catch(() => null);
    if (!res || !res.ok) {
      throw new Error(
        `Chrome CDP is not reachable at ${cdpUrl}. Launch Chrome with tools/launch-chrome.ps1 first.`,
      );
    }
    const info = (await res.json()) as { webSocketDebuggerUrl?: string };
    if (!info.webSocketDebuggerUrl) {
      throw new Error(`No webSocketDebuggerUrl returned from ${cdpUrl}/json/version`);
    }

    const ws = await new Promise<WebSocket>((resolve, reject) => {
      const socket = new WebSocket(info.webSocketDebuggerUrl!);
      const timer = setTimeout(() => reject(new Error("CDP WebSocket connect timeout")), 8000);
      socket.onopen = () => {
        clearTimeout(timer);
        resolve(socket);
      };
      socket.onerror = () => {
        clearTimeout(timer);
        reject(new Error(`Failed to open CDP WebSocket at ${info.webSocketDebuggerUrl}`));
      };
    });

    return new CdpClient(ws);
  }

  send<T = unknown>(
    method: string,
    params?: Record<string, unknown>,
    sessionId?: string,
  ): Promise<T> {
    const id = this.nextId++;
    const payload: Record<string, unknown> = { id, method };
    if (params) payload.params = params;
    if (sessionId) payload.sessionId = sessionId;

    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout on ${method}`));
      }, 25000);

      this.pending.set(id, {
        resolve: (val) => {
          clearTimeout(timer);
          resolve(val as T);
        },
        reject: (err) => {
          clearTimeout(timer);
          reject(err);
        },
      });
      this.ws.send(JSON.stringify(payload));
    });
  }

  async listTargets(): Promise<TargetInfo[]> {
    const res = await this.send<{ targetInfos: TargetInfo[] }>("Target.getTargets");
    return res.targetInfos;
  }

  async newPage(url = "about:blank"): Promise<CdpPage> {
    const { targetId } = await this.send<{ targetId: string }>("Target.createTarget", { url });
    const { sessionId } = await this.send<{ sessionId: string }>("Target.attachToTarget", {
      targetId,
      flatten: true,
    });
    await this.send("Page.enable", {}, sessionId);
    await this.send("Runtime.enable", {}, sessionId);
    return new CdpPage(this, targetId, sessionId);
  }

  close(): void {
    this.ws.close();
  }
}

export class CdpPage {
  constructor(
    private client: CdpClient,
    private targetId: string,
    private sessionId: string,
  ) {}

  async goto(url: string, options?: { timeout?: number }): Promise<void> {
    await this.client.send("Page.navigate", { url }, this.sessionId);
    const deadline = Date.now() + (options?.timeout ?? 25000);
    while (Date.now() < deadline) {
      const state = await this.evaluate<string>("document.readyState").catch(() => "loading");
      if (state === "interactive" || state === "complete") {
        if (state === "complete") return;
      }
      await Bun.sleep(300);
    }
  }

  async waitForTimeout(ms: number): Promise<void> {
    await Bun.sleep(ms);
  }

  async url(): Promise<string> {
    return this.evaluate<string>("window.location.href");
  }

  async title(): Promise<string> {
    return this.evaluate<string>("document.title");
  }

  async evaluate<T = unknown>(expression: string): Promise<T> {
    const res = await this.client.send<{
      result?: { value?: T };
      exceptionDetails?: { text?: string };
    }>(
      "Runtime.evaluate",
      {
        expression: `(() => { return (${expression}); })()`,
        awaitPromise: true,
        returnByValue: true,
      },
      this.sessionId,
    );
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || "Runtime.evaluate exception");
    }
    return res.result?.value as T;
  }

  async evaluateFn<T = unknown>(fn: () => T): Promise<T> {
    const res = await this.client.send<{
      result?: { value?: T };
      exceptionDetails?: { text?: string };
    }>(
      "Runtime.evaluate",
      {
        expression: `(${fn.toString()})()`,
        awaitPromise: true,
        returnByValue: true,
      },
      this.sessionId,
    );
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || "Runtime.evaluate exception");
    }
    return res.result?.value as T;
  }

  async clickSelector(selector: string): Promise<boolean> {
    return this.evaluate<boolean>(
      `(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return false; el.click(); return true; })()`,
    );
  }

  async typeInto(selector: string, text: string): Promise<boolean> {
    const focused = await this.evaluate<boolean>(
      `(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return false; el.focus(); return true; })()`,
    );
    if (!focused) return false;
    await this.client.send("Input.insertText", { text }, this.sessionId);
    return true;
  }

  async pressKey(key: string, code: string, windowsVirtualKeyCode: number): Promise<void> {
    await this.client.send(
      "Input.dispatchKeyEvent",
      { type: "keyDown", key, code, windowsVirtualKeyCode },
      this.sessionId,
    );
    await this.client.send(
      "Input.dispatchKeyEvent",
      { type: "keyUp", key, code, windowsVirtualKeyCode },
      this.sessionId,
    );
  }

  async close(): Promise<void> {
    await this.client
      .send("Target.closeTarget", { targetId: this.targetId })
      .catch(() => undefined);
  }
}

export async function connectChrome(cdpUrl = DEFAULT_CDP_URL): Promise<{
  browser: { close: () => Promise<void> };
  context: { newPage: () => Promise<CdpPage> };
}> {
  const client = await CdpClient.connect(cdpUrl);
  return {
    browser: {
      close: async () => client.close(),
    },
    context: {
      newPage: () => client.newPage("about:blank"),
    },
  };
}

export function detectBlockOrAuth(url: string, title: string, text: string): string | undefined {
  const lowerUrl = url.toLowerCase();
  const lowerTitle = title.toLowerCase();
  const sample = text.slice(0, 2500).toLowerCase();

  if (
    lowerUrl.includes("/login") ||
    lowerUrl.includes("/sign_in") ||
    lowerUrl.includes("/signin") ||
    lowerUrl.includes("accounts.google.com")
  ) {
    return `Authentication required at ${url}`;
  }
  if (
    lowerTitle.includes("just a moment") ||
    lowerTitle.includes("attention required") ||
    sample.includes("verify you are human") ||
    sample.includes("unusual traffic from your computer") ||
    sample.includes("are you a robot") ||
    sample.includes("captcha")
  ) {
    return `Anti-bot or CAPTCHA gate encountered at ${url} — complete manually in Chrome.`;
  }
  return undefined;
}

const EMAIL_RE = /\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g;

export function extractEmailsFromText(input: string): string[] {
  const matches = input.match(EMAIL_RE) || [];
  const filtered = new Set<string>();
  for (const raw of matches) {
    const email = raw.trim().toLowerCase();
    if (
      email.endsWith(".png") ||
      email.endsWith(".jpg") ||
      email.endsWith(".jpeg") ||
      email.endsWith(".webp") ||
      email.endsWith(".svg") ||
      email.endsWith(".gif") ||
      email.includes("example.com") ||
      email.includes("sentry.io") ||
      email.includes("wixpress.com")
    ) {
      continue;
    }
    filtered.add(email);
  }
  return Array.from(filtered);
}

export async function inspectPage(page: CdpPage, url: string, waitMs = 1500): Promise<PageExtract> {
  await page.goto(url, { timeout: 25000 });
  await page.waitForTimeout(waitMs);

  const finalUrl = await page.url().catch(() => url);
  const title = await page.title().catch(() => "");
  const data = await page.evaluateFn(() => {
    const bodyText = document.body ? document.body.innerText : "";
    const links = Array.from(document.querySelectorAll("a[href]")).map((a) => ({
      text: (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 120),
      href: (a as HTMLAnchorElement).href,
    }));
    const mailtos = links
      .filter((l) => l.href.toLowerCase().startsWith("mailto:"))
      .map((l) => l.href.replace(/^mailto:/i, "").split("?")[0].trim());
    return { bodyText: bodyText.slice(0, 25000), links: links.slice(0, 200), mailtos };
  });

  const emails = Array.from(
    new Set([
      ...data.mailtos.map((e) => e.toLowerCase()).filter(Boolean),
      ...extractEmailsFromText(data.bodyText),
    ]),
  );

  const blockedReason = detectBlockOrAuth(finalUrl, title, data.bodyText);
  return {
    ok: !blockedReason,
    url: finalUrl,
    title,
    text: data.bodyText,
    emails,
    links: data.links,
    blockedReason,
  };
}

export async function checkSessionStatus(cdpUrl = DEFAULT_CDP_URL): Promise<void> {
  const client = await CdpClient.connect(cdpUrl);
  try {
    const targets = (await client.listTargets()).filter((t) => t.type === "page");
    console.log(
      JSON.stringify(
        {
          cdpUrl,
          openTabs: targets.length,
          tabs: targets.map((t) => ({ title: t.title, url: t.url })),
        },
        null,
        2,
      ),
    );
  } finally {
    client.close();
  }
}
