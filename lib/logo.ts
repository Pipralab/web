// PipraLab mark, vectorized from the original logo artwork (1280×720 source frame,
// threshold → connected components → contour trace → Douglas–Peucker @ 2.5px).
// Coordinates are source pixels; the mark's five pixel-islands are split here into
// its functional parts without altering the silhouette.

export type Pt = readonly [number, number];

export type PartId =
  | "antennaA"
  | "antennaB"
  | "head"
  | "thorax"
  | "abdomen"
  | "legHind"
  | "legMid"
  | "legFront";

export const VIEWBOX = { x: 196, y: 32, w: 900, h: 590 };
export const CENTER = { x: 645.5, y: 327 }; // bbox centre of the mark
export const EYE = { cx: 877.6, cy: 297.8, r: 26.8 };

export const POLYS: Record<PartId, Pt[]> = {
  abdomen: [[369, 280], [389, 281], [491, 321], [503, 332], [500, 345], [390, 487], [276, 519], [216, 534], [206, 533], [202, 527], [203, 520], [243, 373], [312, 318]],
  thorax: [[662, 254], [729, 257], [734, 265], [734, 321], [727, 330], [643, 389], [629, 398], [619, 398], [564, 351], [556, 343], [555, 334], [631, 265], [646, 257]],
  head: [[813, 212], [841, 209], [844, 213], [887, 225], [908, 236], [931, 261], [942, 281], [974, 370], [971, 388], [942, 408], [926, 411], [831, 377], [802, 363], [781, 343], [767, 311], [766, 266], [776, 239], [786, 228]],
  // antenna bases are tucked a few px into the head so plates seat without a seam
  antennaA: [[806, 222], [892, 93], [1003, 59], [1016, 43], [1026, 38], [1038, 38], [1051, 48], [1054, 66], [1047, 78], [1035, 84], [1012, 78], [908, 111], [838, 220]],
  antennaB: [[882, 232], [942, 159], [1038, 135], [1051, 122], [1062, 117], [1074, 118], [1085, 127], [1088, 147], [1076, 161], [1062, 163], [1043, 155], [953, 179], [904, 243]],
  // the Λ island is two legs sharing a hip; split on its axis
  legHind: [[525, 377], [536, 379], [536, 436], [526, 444], [409, 589], [320, 615], [281, 613], [286, 606], [388, 553]],
  legMid: [[536, 379], [542, 380], [641, 468], [634, 489], [556, 614], [530, 616], [525, 610], [590, 479], [539, 436], [536, 436]],
  legFront: [[720, 380], [732, 382], [826, 464], [869, 584], [874, 592], [900, 610], [899, 616], [859, 616], [852, 611], [791, 487], [728, 434], [720, 431], [681, 457], [669, 449], [656, 430], [658, 422]],
};

// Solid per-part colours sampled from the logo's own blue→cyan ramp (no gradients on site).
export const BRAND = {
  blue: "#3269F6",
  sky: "#3D9CF4",
  aqua: "#47D0F9",
  cyan: "#49E2FC",
} as const;

export const PART_COLOR: Record<PartId, string> = {
  abdomen: BRAND.blue,
  legHind: BRAND.sky,
  legMid: BRAND.sky,
  thorax: BRAND.aqua,
  legFront: BRAND.aqua,
  head: BRAND.cyan,
  antennaA: BRAND.cyan,
  antennaB: BRAND.cyan,
};

// The mark is a side elevation: three legs face us, three mirror on the far side.
// Six legs → six service pathways.
export const SERVICES = [
  { n: "01", name: "AI Agents", slug: "ai-agents", leg: "legFront", side: 1, body: "Tool-using agents that carry real tasks end to end, with guardrails, audit trails and a clean handoff to people." },
  { n: "02", name: "AI Automation", slug: "ai-automation", leg: "legMid", side: 1, body: "Repetitive operations turned into dependable pipelines: documents, support queues, back-office workflows." },
  { n: "03", name: "Software Engineering", slug: "software-engineering", leg: "legHind", side: 1, body: "Custom web and mobile software, engineered to be read, changed and trusted for years." },
  { n: "04", name: "SaaS Development", slug: "saas-development", leg: "legFront", side: -1, body: "From first idea to multi-tenant product: auth, billing, onboarding, analytics, the unglamorous parts done right." },
  { n: "05", name: "Cloud Engineering", slug: "cloud-engineering", leg: "legMid", side: -1, body: "Architecture on AWS, GCP and Azure designed for cost, resilience and growth you can plan for." },
  { n: "06", name: "DevOps", slug: "devops", leg: "legHind", side: -1, body: "CI/CD, infrastructure as code and observability, so shipping on a Friday is a non-event." },
] as const;

export const ANATOMY: Record<Exclude<PartId, "legHind" | "legMid" | "legFront">, { label: string; role: string }> = {
  antennaA: { label: "Antennae", role: "Research & discovery. We sense the problem before we name the solution." },
  antennaB: { label: "Antennae", role: "Information acquisition. Data, domain and constraints gathered first." },
  head: { label: "Head", role: "Intelligence. Models, retrieval and reasoning behind every decision." },
  thorax: { label: "Thorax", role: "Architecture. Where every system connects and the load is carried." },
  abdomen: { label: "Abdomen", role: "Infrastructure core. Data, cloud and distributed systems in reserve." },
};

export function toPath(poly: readonly Pt[]) {
  return "M" + poly.map((p) => p.join(" ")).join("L") + "Z";
}
