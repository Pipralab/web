import { EYE, PART_COLOR, POLYS, VIEWBOX, toPath, type PartId } from "@/lib/logo";

/** The original mark. `mono` uses currentColor; `brand` uses the per-part solids. `explode` offsets parts (CSS fallback for the 3D anatomy). */
export default function Logo({ variant = "mono", explode = 0, className, title = "PipraLab" }: { variant?: "mono" | "brand"; explode?: number; className?: string; title?: string }) {
  const off: Partial<Record<PartId, [number, number]>> = {
    abdomen: [-90, 10], thorax: [0, -60], head: [90, -30], antennaA: [130, -100], antennaB: [130, -100],
    legHind: [-40, 70], legMid: [0, 70], legFront: [50, 70],
  };
  return (
    <svg viewBox={`${VIEWBOX.x} ${VIEWBOX.y} ${VIEWBOX.w} ${VIEWBOX.h}`} className={className} role="img" aria-label={title}>
      <defs>
        <mask id={`eye-${variant}`}>
          <rect x="0" y="0" width="1280" height="720" fill="#fff" />
          <circle cx={EYE.cx} cy={EYE.cy} r={EYE.r} fill="#000" />
        </mask>
      </defs>
      {(Object.keys(POLYS) as PartId[]).map((id) => {
        const [dx, dy] = off[id] ?? [0, 0];
        return (
          <path
            key={id}
            d={toPath(POLYS[id])}
            fill={variant === "brand" ? PART_COLOR[id] : "currentColor"}
            mask={id === "head" ? `url(#eye-${variant})` : undefined}
            style={{ transform: `translate(${dx * explode}px, ${dy * explode}px)`, transition: "transform .8s cubic-bezier(.2,.7,.2,1)" }}
          />
        );
      })}
    </svg>
  );
}
