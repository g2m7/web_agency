# Deployment Guide - VPS, app-lite, and Static Client Sites

This guide covers the active deployment model: `app-lite/` on Bun + Hono + SQLite, plus static client/demo sites served by Nginx.

Do not use the legacy `app/` deployment path for this repo unless a future migration explicitly changes the active codebase.

## Target Architecture

```text
Internet
  |
  -> Nginx 80/443
       |
       |-- agency app domain -> http://127.0.0.1:3006
       |-- /previews/<slug>/ -> /var/www/previews/<slug>/
       |-- client domains -> /var/www/clients/<slug>/
```

Components:

| Component | Technology |
|---|---|
| App runtime | Bun |
| HTTP app | Hono app in `app-lite/src/index.ts` |
| Database | SQLite file under `app-lite/data/` |
| Static previews | Next static export from `templates/out/` |
| Reverse proxy/static server | Nginx |
| SSL | Certbot / Let's Encrypt |

## Prerequisites

- Ubuntu VPS with SSH access.
- Agency domain pointing to the VPS.
- Nginx installed.
- Certbot installed.
- Bun installed.
- Repo cloned on the VPS.
- Sender domain and Resend key ready before outreach.
- Approved PSP/payment links or invoices and ToS URL ready before taking payment.

## Directory Layout

Recommended VPS paths:

```text
/opt/web-agency/                 # repo clone
/opt/web-agency/app-lite/data/   # SQLite DB and app data
/var/www/previews/               # preview static exports
/var/www/clients/                # production client static exports
/var/backups/web-agency/         # DB and deployment backups
```

Create static roots:

```bash
sudo mkdir -p /var/www/previews /var/www/clients /var/backups/web-agency
sudo chown -R $USER:www-data /var/www/previews /var/www/clients /var/backups/web-agency
```

## App Environment

Create `/opt/web-agency/app-lite/.env`:

```bash
PORT=3006
NODE_ENV=production
API_KEY_INTERNAL=<generate-strong-secret>
DATABASE_URL=file:./data/agency.db

RESEND_API_KEY=<real-resend-key>
DODO_API_KEY=<real-dodo-key>
DODO_WEBHOOK_SECRET=<real-dodo-webhook-secret>
POLAR_API_KEY=
POLAR_WEBHOOK_SECRET=

VPS_PREVIEW_PATH=/var/www/previews
VPS_DEPLOY_PATH=/var/www/clients
PREVIEW_DOMAIN=your-agency-domain.com

ALERT_EMAIL_TO=you@yourdomain.com
ALERT_EMAIL_FROM=alerts@your-agency-domain.com
GEMINI_API_KEY=
```

Keep this file out of git.

## Install and Verify

```bash
cd /opt/web-agency/app-lite
bun install
bun run db:migrate
bun run typecheck
bun run test
```

Start manually for a smoke test:

```bash
bun run start
```

Verify locally on the VPS:

```bash
curl -I http://127.0.0.1:3006
```

## systemd Service

Create `/etc/systemd/system/web-agency-app.service`:

```ini
[Unit]
Description=Web Agency app-lite
After=network.target

[Service]
Type=simple
WorkingDirectory=/opt/web-agency/app-lite
EnvironmentFile=/opt/web-agency/app-lite/.env
ExecStart=/usr/bin/env bun run start
Restart=always
RestartSec=5
User=www-data
Group=www-data

[Install]
WantedBy=multi-user.target
```

Then:

```bash
sudo systemctl daemon-reload
sudo systemctl enable web-agency-app
sudo systemctl start web-agency-app
sudo systemctl status web-agency-app
```

If Bun is installed under a user-local path, replace `ExecStart` with the absolute Bun path.

## Nginx App Reverse Proxy

Create `/etc/nginx/sites-available/your-agency-domain.com`:

```nginx
server {
    listen 80;
    server_name your-agency-domain.com www.your-agency-domain.com;

    location /previews/ {
        alias /var/www/previews/;
        try_files $uri $uri/ $uri/index.html =404;
    }

    location / {
        proxy_pass http://127.0.0.1:3006;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable it:

```bash
sudo ln -s /etc/nginx/sites-available/your-agency-domain.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

Add SSL:

```bash
sudo certbot --nginx -d your-agency-domain.com -d www.your-agency-domain.com
sudo certbot renew --dry-run
```

## Preview Deployment

Recommended manual validation flow:

```bash
cd /opt/web-agency/templates
bun install
bun run build
rsync -av --delete out/ /var/www/previews/test-demo/
```

Verify:

```bash
curl -I https://your-agency-domain.com/previews/test-demo/
```

Path-based previews are recommended for the first sprint because they need no per-lead DNS work.

Use preview subdomains only after the manual loop works and DNS automation is worth the complexity.

## Client Production Deployment

For each paying client:

1. Confirm payment.
2. Build the final static site from `templates/`.
3. Copy output to `/var/www/clients/<client-slug>/`.
4. Create an Nginx server block for the client domain.
5. Ask the client to point an A record to the VPS IP.
6. Run Certbot for the client domain after DNS resolves.
7. Run final QA and record human launch approval.

Example client server block:

```nginx
server {
    listen 80;
    server_name clientdomain.com www.clientdomain.com;
    root /var/www/clients/client-slug;
    index index.html;

    location / {
        try_files $uri $uri/ $uri/index.html =404;
    }
}
```

Then:

```bash
sudo nginx -t
sudo systemctl reload nginx
sudo certbot --nginx -d clientdomain.com -d www.clientdomain.com
```

## Backups

Back up SQLite and static deployment metadata daily.

Example:

```bash
mkdir -p /var/backups/web-agency
sqlite3 /opt/web-agency/app-lite/data/agency.db ".backup '/var/backups/web-agency/agency-$(date +%F).db'"
find /var/backups/web-agency -name 'agency-*.db' -mtime +30 -delete
```

Also back up:

- `/opt/web-agency/app-lite/.env`
- `/var/www/previews`
- `/var/www/clients`
- Nginx site configs under `/etc/nginx/sites-available`

## Post-Deploy Verification

App:

```bash
curl -s -o /dev/null -w "%{http_code}" https://your-agency-domain.com
```

API:

```bash
curl -H "x-api-key: <API_KEY_INTERNAL>" https://your-agency-domain.com/api/config
```

Preview:

```bash
curl -I https://your-agency-domain.com/previews/test-demo/
```

Security:

- Port 3006 is not exposed publicly.
- SQLite DB is not web-accessible.
- `.env` is not web-accessible.
- Nginx serves only intended static roots.
- Certbot renewal test passes.

## Launch Blockers

Do not run a real outreach batch until:

- Agency domain and sender domain are configured.
- SPF/DKIM/DMARC pass.
- Resend or equivalent sender is verified.
- CAN-SPAM footer and suppression process are ready.
- Approved payment links, invoices, or bank-transfer instructions exist for 6- and 12-month terms.
- Terms of Service URL is linked in checkout/payment page or invoice notes.
- Preview URL has been tested from a real browser.
