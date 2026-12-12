"use client";

import { useMemo, useState } from "react";
import { POWER_PARTS, STARTING_CIRCUIT_WATTS } from "@/lib/parts";
import { planCircuits, formatNumber } from "@/lib/calculator";

const NAMES = POWER_PARTS.map((p) => p.name);

export default function PowerPlanner() {
  const [loads, setLoads] = useState<number[]>([300, 150, 150]);
  const [circuits, setCircuits] = useState(2);
  const [slot, setSlot] = useState(NAMES[0] ?? "");

  const plan = useMemo(() => planCircuits(loads, circuits, STARTING_CIRCUIT_WATTS), [loads, circuits]);

  const add = () => {
    const p = POWER_PARTS.find((x) => x.name === slot);
    if (p?.watts != null) setLoads((prev) => [...prev, p.watts as number]);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-arcane-200 bg-white p-5">
          <h2 className="text-lg font-extrabold text-slate-900">Your machines</h2>
          <p className="mt-1 text-xs text-slate-500">Pick parts with a published watt draw, or type a custom watt value.</p>
          <div className="mt-4 flex flex-wrap items-end gap-2">
            <div className="min-w-[180px] flex-1">
              <label className="tool-label" htmlFor="pp-part">Part</label>
              <select id="pp-part" className="tool-input" value={slot} onChange={(e) => setSlot(e.target.value)}>
                {NAMES.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <button onClick={add} className="rounded-lg bg-arcane-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-arcane-500">Add watt draw</button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {loads.map((w, i) => (
              <span key={i} className="inline-flex items-center gap-2 rounded-full bg-arcane-50 px-3 py-1.5 text-sm font-bold text-arcane-800">
                {formatNumber(w)} W
                <button onClick={() => setLoads((prev) => prev.filter((_, j) => j !== i))} aria-label={`Remove ${w} watt load`} className="text-arcane-500 hover:text-ember-600">×</button>
              </span>
            ))}
            {loads.length === 0 && <span className="text-sm text-slate-500">No loads added.</span>}
          </div>
          <div className="mt-5">
            <label className="tool-label" htmlFor="pp-circuits">Circuits on the panel ({formatNumber(STARTING_CIRCUIT_WATTS)} W each)</label>
            <input id="pp-circuits" className="tool-input" type="number" min={1} max={8} value={circuits} onChange={(e) => setCircuits(Math.max(1, Math.min(8, Number(e.target.value) || 1)))} />
            <p className="mt-1 text-xs text-slate-500">The starting panel has two circuits. The Electrician adds a third circuit for about $2,500.</p>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-volt-300 bg-volt-50 p-5">
          <h2 className="text-lg font-extrabold text-slate-900">Circuit check</h2>
          <div className="mt-4 space-y-2">
            {plan.loadPerCircuit.map((w, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>Circuit {i + 1}</span>
                  <span>{formatNumber(w)} / {formatNumber(plan.capacityPerCircuit)} W</span>
                </div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-white">
                  <div className={`h-full ${w > plan.capacityPerCircuit ? "bg-ember-500" : w > plan.capacityPerCircuit * 0.85 ? "bg-relic-500" : "bg-volt-500"}`} style={{ width: `${Math.min(100, (w / plan.capacityPerCircuit) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className={`verdict mt-5 ${plan.overloaded ? "verdict-bad" : "verdict-good"}`}>
            {plan.overloaded
              ? `Breaker would trip: ${formatNumber(plan.overWatts)} W over circuit capacity. Add ${plan.extraCircuitsNeeded} circuit${plan.extraCircuitsNeeded === 1 ? "" : "s"} (~$${formatNumber(plan.electricianCost)} at the Electrician) or move machines between circuits.`
              : `All circuits within the ${formatNumber(plan.capacityPerCircuit)} W limit. Leave headroom for upgrades — a faster card often draws more than the one it replaces.`}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            Circuit limits and Electrician prices come from frame-by-frame gameplay documentation, not an
            official published formula. This tool is a planning aid; the in-game panel is the final authority.
          </p>
        </div>
      </div>
    </div>
  );
}
