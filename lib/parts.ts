// Parts database for Build an AI. All values transcribed from buildanai.org/parts/
// (last checked 10 Dec 2026, 9 sources) — see docs/关键词素材.md §2.
// Blank = no public source published the value; never invent one.

export type PartCategory = "GPU" | "CPU" | "Cooling" | "PSU" | "RAM" | "Storage" | "Rack" | "Cable";

export type Part = {
  name: string;
  category: PartCategory;
  price: string;
  computeTF: number | null;
  watts: number | null;
  ramGB: number | null;
  capacity: string;
  how: string;
  sourceCount: number;
  note?: string;
};

export const PARTS: Part[] = [
  // GPUs — the component that moves test time and earnings most.
  { name: "Varro Spark", category: "GPU", price: "$0", computeTF: 1, watts: null, ramGB: null, capacity: "—", how: "Starter kit: open the box on the driveway during the tutorial", sourceCount: 1 },
  { name: "Varro Pulse 4", category: "GPU", price: "$120", computeTF: 4, watts: 150, ramGB: 8, capacity: "—", how: "Rigstock (in-game Browser), or a possible GPU Crate drop", sourceCount: 1, note: "First upgrade most guides recommend" },
  { name: "Varro Surge 12", category: "GPU", price: "$600", computeTF: 12, watts: 250, ramGB: 16, capacity: "—", how: "Rigstock after shipping Gen 1", sourceCount: 1 },
  { name: "Varro Apex 40", category: "GPU", price: "$2,500", computeTF: 40, watts: 450, ramGB: 32, capacity: "—", how: "Rigstock after shipping Gen 2; two come in the OP Pack (499 R$)", sourceCount: 2 },
  { name: "Varro Atelier 110", category: "GPU", price: "$9,000", computeTF: 110, watts: 300, ramGB: 40, capacity: "—", how: "Rigstock", sourceCount: 1 },
  { name: "Varro Rackline 400", category: "GPU", price: "$30,000", computeTF: 400, watts: 500, ramGB: 96, capacity: "—", how: "Rigstock", sourceCount: 2 },
  { name: "Varro Tidal 1600", category: "GPU", price: "$120,000", computeTF: 1600, watts: null, ramGB: null, capacity: "—", how: "Rigstock", sourceCount: 1 },
  { name: "Varro Halo 160", category: "GPU", price: "—", computeTF: 160, watts: null, ramGB: null, capacity: "—", how: "GPU Crate or OP Pack — store says it cannot be bought anywhere else", sourceCount: 2 },
  { name: "Borealis", category: "GPU", price: "—", computeTF: 320, watts: null, ramGB: null, capacity: "—", how: "Not purchasable at check; only visible as a store record", sourceCount: 1 },
  // CPUs
  { name: "Quill Q3", category: "CPU", price: "$0", computeTF: null, watts: null, ramGB: null, capacity: "—", how: "Starter kit: workbench in the garage", sourceCount: 1 },
  { name: "Quill Ridge 32", category: "CPU", price: "—", computeTF: null, watts: null, ramGB: null, capacity: "—", how: "Browser > Servers > Page 1, Item 4; 2 per node", sourceCount: 1 },
  // Cooling
  { name: "Gale Tower", category: "Cooling", price: "$0", computeTF: null, watts: null, ramGB: null, capacity: "CPU cooler", how: "Starter kit: on the desk", sourceCount: 1 },
  { name: "Gale Wall 80", category: "Cooling", price: "—", computeTF: null, watts: null, ramGB: null, capacity: "Server cooling", how: "Browser > Servers > Page 2, Item 4; 3 per node", sourceCount: 1 },
  { name: "Gale 120", category: "Cooling", price: "$10", computeTF: null, watts: 5, ramGB: null, capacity: "Cools 300 W", how: "Rigstock > Power tab", sourceCount: 1 },
  { name: "Gale Glacier 30", category: "Cooling", price: "$45,000", computeTF: null, watts: null, ramGB: null, capacity: "Room AC", how: "Browser > Power > page 3, after unlocking the Small Warehouse", sourceCount: 1 },
  // PSUs
  { name: "Hearth 300", category: "PSU", price: "$30", computeTF: null, watts: 300, ramGB: null, capacity: "300 W", how: "Starter kit (free) or Rigstock", sourceCount: 1 },
  { name: "Hearth 550", category: "PSU", price: "$60", computeTF: null, watts: 550, ramGB: null, capacity: "550 W", how: "Rigstock > Power", sourceCount: 1 },
  { name: "Hearth 850", category: "PSU", price: "$130", computeTF: null, watts: 850, ramGB: null, capacity: "850 W", how: "Rigstock > Power", sourceCount: 1 },
  { name: "Hearth 1200", category: "PSU", price: "$260", computeTF: null, watts: 1200, ramGB: null, capacity: "1,200 W", how: "Rigstock > Power", sourceCount: 1 },
  { name: "Hearth 1600", category: "PSU", price: "$420", computeTF: null, watts: 1600, ramGB: null, capacity: "1,600 W", how: "Rigstock; also included in the OP Pack", sourceCount: 2 },
  { name: "Hearth 2400 Hot-swap", category: "PSU", price: "—", computeTF: null, watts: 2400, ramGB: null, capacity: "2,400 W", how: "Browser > Servers > Page 2, Item 1; 2 per node", sourceCount: 1 },
  // RAM
  { name: "Tally 8 GB", category: "RAM", price: "$0", computeTF: null, watts: null, ramGB: 8, capacity: "8 GB", how: "Starter kit: open the box outside the garage", sourceCount: 1 },
  { name: "Tally 32 GB", category: "RAM", price: "—", computeTF: null, watts: null, ramGB: 32, capacity: "32 GB", how: "OP Pack includes two", sourceCount: 1 },
  { name: "Tally 128 GB ECC", category: "RAM", price: "—", computeTF: null, watts: null, ramGB: 128, capacity: "128 GB", how: "Browser > Servers > Page 1, Item 5; 3 per node", sourceCount: 1 },
  // Storage
  { name: "Burrow 250", category: "Storage", price: "$0", computeTF: null, watts: null, ramGB: null, capacity: "250 GB SATA III SSD", how: "Starter kit: sits on top of the router", sourceCount: 1 },
  { name: "Burrow Sled 4T", category: "Storage", price: "—", computeTF: null, watts: null, ramGB: null, capacity: "4 TB", how: "Browser > Servers > Page 2, Item 3", sourceCount: 1 },
  // Racks & cables
  { name: "Corbel N4", category: "Rack", price: "—", computeTF: null, watts: null, ramGB: null, capacity: "Rack-mount node", how: "Hand-build one to unlock preassembled nodes; see the rack guide", sourceCount: 1 },
  { name: "Corbel R4", category: "Rack", price: "—", computeTF: null, watts: null, ramGB: null, capacity: "4 nodes", how: "Small Warehouse rack; 8 bays A1-A4 / B1-B4", sourceCount: 1 },
  { name: "Corbel R4L", category: "Rack", price: "—", computeTF: null, watts: null, ramGB: null, capacity: "4 nodes, liquid", how: "Big Warehouse / Data Hall; needs a Coolant Hose", sourceCount: 1 },
  { name: "Network Switch", category: "Cable", price: "—", computeTF: null, watts: null, ramGB: null, capacity: "+4 PC connections", how: "Rigstock via Browser", sourceCount: 1 },
  { name: "Power Strip", category: "Cable", price: "—", computeTF: null, watts: null, ramGB: null, capacity: "+6 sockets", how: "Does not increase total electricity supply", sourceCount: 1 },
];

export const CATEGORIES: PartCategory[] = ["GPU", "CPU", "Cooling", "PSU", "RAM", "Storage", "Rack", "Cable"];

/** Parts with a published fixed compute value — everything else is excluded from the calculator. */
export const COMPUTE_PARTS = PARTS.filter((p) => p.computeTF !== null);
/** Parts with a published watt draw. */
export const POWER_PARTS = PARTS.filter((p) => p.watts !== null);

export const STARTING_CIRCUIT_WATTS = 1800; // per circuit, starting panel has 2 circuits = 3,600 W
export const EXTRA_CIRCUIT_COST = 2500; // electrician: +1,800 W
export const HEAVY_CIRCUIT_COST = 6000; // electrician: +2,400 W
