import { SITE } from "@/lib/site";

type QA = { q: string; a: React.ReactNode };

export function faqJsonLd(faqs: QA[]) {
  const strip = (a: React.ReactNode): string => {
    if (typeof a === "string") return a;
    if (typeof a === "number") return String(a);
    if (a == null || typeof a === "boolean") return "";
    if (Array.isArray(a)) return a.map((x) => strip(x as React.ReactNode)).join(" ");
    if (typeof a === "object" && a !== null && "props" in a) {
      return strip((a as { props: { children?: React.ReactNode } }).props.children);
    }
    return "";
  };
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: strip(f.a) },
    })),
  };
}

export default function FaqSection({ faqs, title = "FAQ" }: { faqs: QA[]; title?: string }) {
  const jsonLd = faqJsonLd(faqs);
  return (
    <section className="mt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h2 className="text-2xl font-extrabold border-b-2 border-arcane-200 pb-2 mb-4">{title}</h2>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <details
            key={i}
            className="group rounded-xl border border-arcane-100 bg-white open:shadow-sm"
            open={i === 0}
          >
            <summary className="cursor-pointer list-none px-4 py-3 font-bold text-slate-800 group-open:text-arcane-700">
              {f.q}
            </summary>
            <div className="px-4 pb-4 text-slate-600 leading-relaxed">{f.a}</div>
          </details>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-400">
        Data checked {SITE.lastDataCheck}. {SITE.game.name} updates often — we re-verify numbers after each update.
      </p>
    </section>
  );
}
