"use client";

import Link from "next/link";
import { SERVICES } from "@/lib/logo";
import { emit, store } from "@/lib/scroll";

// Hover or focus a service: its leg lifts out of the model in the 3D scene.
export default function ServiceIndex() {
  const set = (i: number) => () => ((store.service = i), emit());
  return (
    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 border-t-2 border-paper/80">
      {SERVICES.map((s, i) => (
        <li key={s.n} className="border-b-2 lg:border-b-0 lg:border-r-2 border-paper/80 last:border-r-0">
          <Link
            href={`/services/${s.slug}`}
            className="group block h-full p-4 transition-colors hover:bg-lime hover:text-carbon focus-visible:bg-lime focus-visible:text-carbon"
            onMouseEnter={set(i)}
            onMouseLeave={set(-1)}
            onFocus={set(i)}
            onBlur={set(-1)}
          >
            <span className="label">{s.n} · {s.side > 0 ? "near side" : "far side"}</span>
            <h3 className="mt-3 font-display text-2xl font-semibold leading-none tracking-tight">{s.name}</h3>
            <p className="mt-3 text-sm leading-snug opacity-80 lg:max-h-0 lg:overflow-hidden lg:opacity-0 lg:group-hover:max-h-40 lg:group-hover:opacity-100 lg:group-focus-visible:max-h-40 lg:group-focus-visible:opacity-100 transition-all duration-500">{s.body}</p>
          </Link>
        </li>
      ))}
    </ol>
  );
}
