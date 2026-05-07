import Link from "next/link";
import { NICHE_CATALOG } from "@/lib/content";

const nicheColors: Record<string, { bg: string; text: string; border: string }> = {
  hvac: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
  "pool-services": { bg: "bg-cyan-50", text: "text-cyan-700", border: "border-cyan-200" },
  "auto-detailing": { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  chiropractor: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
  "dog-grooming": { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200" },
};

export default function DemoIndex() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Niche Demo Templates
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Preview ready-to-deploy website templates for each niche. Each demo
            uses industry-optimized layouts, content, and CTAs.
          </p>
        </div>

        <div className="grid gap-6">
          {NICHE_CATALOG.map((niche) => {
            const colors = nicheColors[niche.slug] ?? {
              bg: "bg-gray-50",
              text: "text-gray-700",
              border: "border-gray-200",
            };
            return (
              <Link
                key={niche.slug}
                href={`/demo/${niche.slug}`}
                className={`block p-6 rounded-xl border-2 ${colors.border} ${colors.bg} hover:shadow-lg transition-all duration-200 group`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2
                      className={`text-xl font-semibold ${colors.text} group-hover:underline`}
                    >
                      {niche.label}
                    </h2>
                    <p className="text-gray-600 mt-1">
                      {niche.vertical} · {niche.city}, {niche.state}
                    </p>
                  </div>
                  <span
                    className={`text-sm font-medium px-3 py-1 rounded-full ${colors.bg} ${colors.text} border ${colors.border}`}
                  >
                    Preview →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/catalog"
            className="text-sm text-gray-500 hover:text-gray-700 underline"
          >
            View full block catalog →
          </Link>
        </div>
      </div>
    </div>
  );
}
