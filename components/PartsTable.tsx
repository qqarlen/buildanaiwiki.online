"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, PARTS, type PartCategory } from "@/lib/parts";

export default function PartsTable() {
  const [category, setCategory] = useState<PartCategory | "All">("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"name" | "price" | "tf">("name");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = PARTS.filter(
      (p) => (category === "All" || p.category === category) && (!q || p.name.toLowerCase().includes(q) || p.how.toLowerCase().includes(q))
    );
    const priceNum = (s: string) => {
      const m = s.match(/\$([\d,]+)/);
      return m ? Number(m[1].replace(/,/g, "")) : -1;
    };
    return [...filtered].sort((a, b) => {
      if (sort === "price") return priceNum(b.price) - priceNum(a.price);
      if (sort === "tf") return (b.computeTF ?? -1) - (a.computeTF ?? -1);
      return a.name.localeCompare(b.name);
    });
  }, [category, query, sort]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-arcane-200 bg-white p-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a part…"
          aria-label="Search parts"
          className="min-w-[180px] flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-arcane-400"
        />
        <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort parts" className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold">
          <option value="name">Sort: name</option>
          <option value="price">Sort: price</option>
          <option value="tf">Sort: compute</option>
        </select>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {(["All", ...CATEGORIES] as const).map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${category === c ? "bg-arcane-600 text-white" : "bg-arcane-50 text-arcane-800 hover:bg-arcane-100"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-500">Showing {rows.length} of {PARTS.length} parts. A blank value means no public source has published it — it is never silently treated as zero.</p>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-arcane-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-arcane-50 text-xs uppercase tracking-wide text-slate-600">
            <tr>
              <th className="px-3 py-3 text-left">Part</th>
              <th className="px-3 py-3 text-left">Type</th>
              <th className="px-3 py-3 text-left">Price</th>
              <th className="px-3 py-3 text-left">Compute</th>
              <th className="px-3 py-3 text-left">Watts</th>
              <th className="px-3 py-3 text-left">RAM</th>
              <th className="px-3 py-3 text-left">Notes</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.name} className="border-t border-slate-100 align-top">
                <td className="px-3 py-3 font-bold text-slate-900">{p.name}</td>
                <td className="px-3 py-3"><span className="rounded bg-arcane-50 px-2 py-0.5 text-xs font-bold text-arcane-800">{p.category}</span></td>
                <td className="px-3 py-3 text-slate-700">{p.price}</td>
                <td className="px-3 py-3 text-slate-700">{p.computeTF !== null ? `${p.computeTF} TF` : "—"}</td>
                <td className="px-3 py-3 text-slate-700">{p.watts !== null ? `${p.watts} W` : "—"}</td>
                <td className="px-3 py-3 text-slate-700">{p.ramGB !== null ? `${p.ramGB} GB` : "—"}</td>
                <td className="px-3 py-3 text-xs text-slate-600">
                  {p.note ?? p.capacity}
                  <div className="mt-1 text-slate-400">{p.how}</div>
                  <div className="mt-1 text-slate-400">{p.sourceCount} source{p.sourceCount === 1 ? "" : "s"}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
