import Link from "next/link";
import PageHero from "@/components/PageHero";
import { POPULAR_PAGES } from "@/lib/site";

export default function NotFound() {
  return (
    <div>
      <PageHero
        title="Page Not Found"
        subtitle="That summon came up empty. Here are the pages most players are looking for."
        image="/images/official/shot-75812254057157.png"
      />
      <div className="mt-8 grid md:grid-cols-3 gap-4">
        {POPULAR_PAGES.map((p) => (
          <Link key={p.href} href={p.href} className="data-card hover:border-arcane-400 transition block">
            <div className="font-extrabold text-slate-900">{p.label}</div>
            <div className="text-xs text-slate-500">{p.href}</div>
          </Link>
        ))}
      </div>
      <p className="mt-6 text-sm text-slate-600">
        Or head back to the <Link href="/" className="text-arcane-700 font-bold hover:underline">home page</Link>.
      </p>
    </div>
  );
}
