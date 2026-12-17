"use client";

import dynamic from "next/dynamic";
import { useEffect, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Logo from "./Logo";
import { ANATOMY } from "@/lib/logo";
import { CHAPTERS, emit, store, subscribe, timeline } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const chapterNow = () => Math.round(store.t);
const noop = () => () => {};
let glOk: boolean | undefined;
const detectGl = () => {
  if (glOk === undefined) {
    try {
      glOk = !!document.createElement("canvas").getContext("webgl2");
    } catch {
      glOk = false;
    }
  }
  return glOk;
};
const motionQuery = () => matchMedia("(prefers-reduced-motion: reduce)");
export function useReducedMotion() {
  return useSyncExternalStore(
    (f) => {
      const m = motionQuery();
      m.addEventListener("change", f);
      return () => m.removeEventListener("change", f);
    },
    () => motionQuery().matches,
    () => false,
  );
}
const hoverNow = () => store.hover;

export default function Experience() {
  const gl = useSyncExternalStore(noop, detectGl, () => false);
  const reduced = useReducedMotion();

  useEffect(() => {
    store.reduced = reduced;
    document.documentElement.classList.toggle("motion", !reduced);
  }, [reduced]);

  useEffect(() => {
    store.mobile = innerWidth / innerHeight < 0.9;
    // read the capability directly: during hydration `gl` is briefly the server value (false)
    if (!detectGl()) document.documentElement.classList.add("no-gl");
  }, []);

  // scroll → scene timeline (native scroll, never hijacked)
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
    let tops: number[] = [], heights: number[] = [], raf = 0, last = -1;
    const measure = () => {
      tops = els.map((el) => el.getBoundingClientRect().top + scrollY);
      heights = els.map((el) => el.offsetHeight);
      update();
    };
    const update = () => {
      raf = 0;
      const r = timeline(tops, heights, scrollY, innerHeight);
      store.t = r.t;
      store.local = r.local;
      store.edge = r.edge;
      store.over = Math.max(0, (scrollY - tops[tops.length - 1]) / innerHeight);
      store.bgA = CHAPTERS[r.i].bg;
      store.bgB = CHAPTERS[Math.min(r.i + 1, 6)].bg;
      els.forEach((el, k) => el.style.setProperty("--p", r.local[k].toFixed(4)));
      const c = Math.round(r.t);
      if (c !== last) {
        last = c;
        if (c > 1) store.hover = null;
        emit();
      }
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    addEventListener("scroll", onScroll, { passive: true });
    const onPointer = (e: PointerEvent) => {
      store.px = (e.clientX / innerWidth) * 2 - 1;
      store.py = (e.clientY / innerHeight) * 2 - 1;
    };
    addEventListener("pointermove", onPointer, { passive: true });
    measure();
    return () => {
      ro.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(raf);
    };
  }, []);

  // typography choreography
  useGSAP(
    () => {
      if (reduced) return;
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              stagger: 0.09,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        });
      });
      // chapter numerals: variable weight 300 → 700 as they cross the screen, revealed by a mask
      gsap.utils.toArray<HTMLElement>("[data-weight]").forEach((el) => {
        gsap.fromTo(el, { fontWeight: 300 }, { fontWeight: 700, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", ease: "power3.out", duration: 1.2, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        // above-the-fold hero copy plays on load; everything else waits for its scroll position
        const hero = !!el.closest("#enter");
        gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: "expo.out", delay: hero ? 0.5 : 0, scrollTrigger: hero ? undefined : { trigger: el, start: "top 95%", once: true } });
      });
      // hero headline recedes into the scene as you leave it
      gsap.to("[data-hero-title]", {
        scale: 0.8, yPercent: -18, transformOrigin: "0% 0%", ease: "none",
        scrollTrigger: { trigger: "#enter", start: "top top", end: "bottom top", scrub: true },
      });
      // Build: horizontal module track on wide screens
      gsap.matchMedia().add("(min-width: 900px)", () => {
        const track = document.querySelector<HTMLElement>(".build-track");
        if (!track) return;
        gsap.to(track, {
          x: () => -(track.scrollWidth - innerWidth + 48),
          ease: "none",
          scrollTrigger: { trigger: "#build", start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
        });
      });
    },
    { dependencies: [reduced] },
  );

  return (
    <>
      {gl && (
        <div className="fixed inset-0 z-0" aria-hidden>
          <SceneMount />
        </div>
      )}
      <Header />
      <Rail />
      <Inspector />
    </>
  );
}

function SceneMount() {
  useEffect(() => {
    // the canvas now paints chapter colours; drop the DOM fallbacks one frame later
    const id = requestAnimationFrame(() => {
      document.documentElement.classList.add("gl");
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return <Scene />;
}

function useChapter() {
  return useSyncExternalStore(subscribe, chapterNow, () => 0);
}

function Header() {
  const c = useChapter();
  const ch = CHAPTERS[c];
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-4 px-5 py-4 md:px-8 text-white mix-blend-difference">
      <a href="#enter" className="flex items-center gap-2.5" aria-label="PipraLab, back to top">
        <Logo className="h-7 w-auto" />
        <span className="font-display text-xl font-semibold tracking-tight">PipraLab</span>
      </a>
      <p className="label hidden md:flex gap-3 tabular-nums" aria-live="polite">
        <span>{ch.n} / 07</span>
        <span className="opacity-70">{ch.name}</span>
      </p>
      <a href="#together" className="label border-2 border-current px-3 py-2 hover:bg-white hover:text-black transition-colors">
        Start a project
      </a>
    </header>
  );
}

function Rail() {
  const c = useChapter();
  return (
    <nav aria-label="Chapters" className="fixed right-3 md:right-6 top-1/2 z-40 -translate-y-1/2 text-white mix-blend-difference">
      <ol className="flex flex-col gap-3">
        {CHAPTERS.map((ch, i) => (
          <li key={ch.id}>
            <a href={`#${ch.id}`} className="group flex items-center justify-end gap-3" aria-current={i === c ? "step" : undefined}>
              <span className="label hidden md:block opacity-0 group-hover:opacity-100 transition-opacity">{ch.name}</span>
              <span className={`block h-[2px] bg-current transition-all duration-500 ${i === c ? "w-10" : "w-4 opacity-50"}`} />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Inspector() {
  const hover = useSyncExternalStore(subscribe, hoverNow, () => null);
  const info = !hover
    ? null
    : hover.startsWith("leg")
      ? { label: "Legs", role: "Six service pathways. Three you can see, three on the far side. Scroll to take it apart." }
      : ANATOMY[hover as keyof typeof ANATOMY];
  return (
    <div
      className={`fixed bottom-5 left-5 z-40 max-w-[min(360px,calc(100vw-2.5rem))] bg-carbon text-paper p-4 transition-all duration-300 ${info ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"}`}
      aria-live="polite"
    >
      {info && (
        <>
          <p className="label text-lime">Inspecting · {info.label}</p>
          <p className="mt-2 leading-snug">{info.role}</p>
        </>
      )}
    </div>
  );
}
