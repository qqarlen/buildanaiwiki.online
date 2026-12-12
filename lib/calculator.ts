// Pure calculation layer for Build an AI tools. No React here — tsc-testable.
import { COMPUTE_PARTS, STARTING_CIRCUIT_WATTS, type Part } from "@/lib/parts";

export type BuildLine = { name: string; qty: number };

export function partByName(name: string): Part | undefined {
  return COMPUTE_PARTS.find((p) => p.name === name);
}

function parsePrice(price: string): number {
  const m = price.match(/\$([\d,]+)/);
  return m ? Number(m[1].replace(/,/g, "")) : 0;
}

export type BuildResult = {
  totalTF: number;
  totalWatts: number;
  totalCost: number;
  missing: number;
  lines: { name: string; qty: number; tf: number; watts: number; cost: number; known: boolean }[];
};

/** Sum a build. Unknown watts/price contribute 0 and are flagged, never guessed. */
export function evaluateBuild(lines: BuildLine[]): BuildResult {
  let totalTF = 0;
  let totalWatts = 0;
  let totalCost = 0;
  let missing = 0;
  const out: BuildResult["lines"] = [];
  for (const line of lines) {
    const p = partByName(line.name);
    const qty = Math.max(0, Math.min(60, Math.floor(line.qty) || 0));
    if (!p) {
      missing += qty;
      out.push({ name: line.name, qty, tf: 0, watts: 0, cost: 0, known: false });
      continue;
    }
    const tf = (p.computeTF ?? 0) * qty;
    const watts = (p.watts ?? 0) * qty;
    const cost = parsePrice(p.price) * qty;
    totalTF += tf;
    totalWatts += watts;
    totalCost += cost;
    if (p.watts === null || p.price === "—") missing += qty;
    out.push({ name: line.name, qty, tf, watts, cost, known: p.watts !== null });
  }
  return { totalTF, totalWatts, totalCost, missing, lines: out };
}

/** One observed sample: +$220/min at 8 TF, +$440/min at 16 TF. No official formula — linear only as a what-if. */
export function estimateCashPerMinute(totalTF: number): { low: number; high: number } | null {
  if (totalTF <= 0) return null;
  // 220/8 = 27.5 per TF at the low sample; 440/16 = 27.5 at the high sample.
  const perTF = 27.5;
  return { low: Math.round(totalTF * perTF * 0.8), high: Math.round(totalTF * perTF * 1.2) };
}

export type CircuitPlan = {
  circuits: number;
  capacityPerCircuit: number;
  loadPerCircuit: number[];
  overloaded: boolean;
  overWatts: number;
  extraCircuitsNeeded: number;
  electricianCost: number;
};

/**
 * Greedy first-fit across circuits. Each circuit caps at `capacityPerCircuit` watts.
 * Electrician adds whole circuits at a fixed cost. No invented overage behavior.
 */
export function planCircuits(
  loads: number[],
  circuits: number,
  capacityPerCircuit = STARTING_CIRCUIT_WATTS
): CircuitPlan {
  const count = Math.max(1, Math.min(8, Math.floor(circuits) || 1));
  const bins: number[] = Array.from({ length: count }, () => 0);
  for (const raw of loads) {
    const w = Math.max(0, Math.floor(raw) || 0);
    let placed = false;
    for (let i = 0; i < bins.length; i++) {
      if (bins[i] + w <= capacityPerCircuit) {
        bins[i] += w;
        placed = true;
        break;
      }
    }
    if (!placed) {
      let smallest = 0;
      for (let i = 1; i < bins.length; i++) if (bins[i] < bins[smallest]) smallest = i;
      bins[smallest] += w; // intentionally overloaded; report it rather than hiding it
    }
  }
  const over = bins.reduce((s, b) => s + Math.max(0, b - capacityPerCircuit), 0);
  const extra = bins.filter((b) => b > capacityPerCircuit).length;
  return {
    circuits: count,
    capacityPerCircuit,
    loadPerCircuit: bins,
    overloaded: over > 0,
    overWatts: over,
    extraCircuitsNeeded: extra,
    electricianCost: extra * 2500,
  };
}

export function formatNumber(n: number): string {
  return Math.round(n).toLocaleString("en-US");
}
