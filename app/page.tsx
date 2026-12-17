import type { CSSProperties } from "react";
import Link from "next/link";
import { SERVICES } from "@/lib/logo";
import Experience from "@/components/Experience";
import Simulation from "@/components/Simulation";
import ContactForm from "@/components/ContactForm";
import Logo from "@/components/Logo";
import ServiceIndex from "@/components/ServiceIndex";
import { CHAPTERS } from "@/lib/scroll";
import { CONTACT_EMAIL } from "@/lib/inquiry";

const vars = (i: number) => ({ "--bg": CHAPTERS[i].bg, "--ink": CHAPTERS[i].ink }) as CSSProperties;

const MODULES = [
  { n: "01", name: "Interface", c: "#151515", body: "Web and mobile front-ends that people understand on first use." },
  { n: "02", name: "Business logic", c: "#F2F1EB", body: "Your rules, encoded, tested and explainable. The part that makes it yours." },
  { n: "03", name: "Intelligence", c: "#49E2FC", body: "Models, retrieval and agents wired in where they earn their keep." },
  { n: "04", name: "APIs & integrations", c: "#3269F6", body: "Typed contracts to payments, CRMs, ERPs and messaging. Connected, not duct-taped." },
  { n: "05", name: "Data", c: "#F2F1EB", body: "Schemas and pipelines designed for the questions you’ll ask next year." },
  { n: "06", name: "Security & observability", c: "#151515", body: "Auth, permissions, audit logs and tracing, built in from the first commit." },
];

const PIPELINE = ["Commit", "Build", "Test", "Deploy", "Observe", "Scale"];

const LABS = [
  { k: "SaaS products", body: "We build our own products in the same lab, so the playbook we sell is one we use." },
  { k: "Applied research", body: "Evaluations, retrieval strategies, agent reliability. Measured on real tasks, written up plainly." },
  { k: "Prototypes", body: "Two-week builds that answer one question: should this exist? Cheap to make, cheap to kill." },
  { k: "Open experiments", body: "Tools, templates and small open-source pieces that fall out of client work." },
];

export default function Home() {
  return (
    <>
      <Experience />
      <main className="relative z-10">
        {/* 01 — ENTER THE LAB */}
        <section id="enter" data-chapter style={vars(0)} className="min-h-[150svh] px-5 md:px-8">
          <div className="sticky top-0 flex min-h-svh flex-col justify-between pt-24 pb-8">
            <div data-hero-title>
              <p className="label mb-6 md:mb-10">PipraLab · Creative technology lab</p>
              <h1 className="display t-mega">
                <span className="block" data-split>Small</span>
                <span className="block pl-[8vw]" data-split>by nature.</span>
                <span className="block serif font-normal tracking-tight text-pipra" data-split>Intelligent</span>
                <span className="block pl-[16vw]" data-split>by design.</span>
              </h1>
            </div>
            <div className="fallback-only absolute right-6 top-1/3 w-[42vw] max-w-2xl"><Logo variant="brand" className="w-full h-auto" /></div>
            <div className="mt-10 grid items-end gap-8 md:grid-cols-[minmax(0,34rem)_1fr]">
              <div className="slab-m">
                <p className="text-xl md:text-2xl leading-snug" data-rise>
                  PipraLab builds intelligent software, automates business operations and engineers technology that scales.
                </p>
                <div className="mt-6 flex flex-wrap gap-3" data-rise>
                  <a href="#together" className="btn-solid">Start a project <span aria-hidden>→</span></a>
                  <a href="#anatomy" className="btn-line">Explore the Lab <span aria-hidden>↓</span></a>
                </div>
              </div>
              <p className="label hidden md:block justify-self-end text-right max-w-[22ch]">Hover the model. Every part of the mark has a job.</p>
            </div>
          </div>
        </section>

        {/* 02 — ANATOMY */}
        <section id="anatomy" data-chapter style={vars(1)} className="min-h-[230svh] px-5 md:px-8">
          <div className="sticky top-0 flex min-h-svh flex-col justify-between pt-24 pb-8">
            <div className="flex items-start justify-between gap-6">
              <h2 className="display t-big max-w-[12ch]">
                <span className="block" data-split>Anatomy of</span>
                <span className="block serif text-lime" data-split>intelligence</span>
              </h2>
              <p className="numeral text-paper/90 -mt-4 hidden md:block" data-weight aria-hidden>02</p>
            </div>
            <div className="fallback-only mx-auto w-[min(80vw,720px)] text-paper"><Logo explode={1} className="w-full h-auto" /></div>
            <div className="slab-m">
              <p className="max-w-[56ch] mb-6 text-paper/85" data-rise>
                The PipraLab mark is a side elevation. Antennae <em className="serif">sense</em>, the head <em className="serif">decides</em>, the thorax <em className="serif">carries</em>, the abdomen <em className="serif">stores</em>. Three legs face you and three mirror on the far side: six pathways that move the work.
              </p>
              <ServiceIndex />
            </div>
          </div>
        </section>

        {/* 03 — THINK */}
        <section id="think" data-chapter style={vars(2)} className="px-5 md:px-8 pt-[40svh] pb-32">
          <div className="grid gap-10 md:grid-cols-[1fr_1fr] items-end mb-16 md:mb-24">
            <h2 className="display t-huge">
              <span className="block" data-split>Think.</span>
              <span className="block serif text-[0.55em] leading-[1.05] tracking-tight" data-split>Inside the intelligence core.</span>
            </h2>
            <p className="text-xl md:text-2xl leading-snug max-w-[30ch]" data-rise>
              Information comes in messy. Useful systems turn it into decisions, and decisions into actions that someone can audit.
            </p>
          </div>
          <Simulation />
        </section>

        {/* 04 — BUILD */}
        <section id="build" data-chapter style={vars(3)} className="build-scroller">
          <div className="build-sticky px-5 md:px-8 pt-24 pb-8">
            <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div className="slab-m">
                <h2 className="display t-huge">
                  <span className="block" data-split>Build.</span>
                </h2>
                <p className="mt-6 text-xl leading-snug max-w-[32ch]" data-rise>
                  The thorax carries everything, so we build it in modules. Each layer is designed, tested and replaceable on its own, then assembled into one product.
                </p>
              </div>
              <p className="label md:justify-self-end md:text-right max-w-[26ch] hidden md:block">Scroll: six modules assemble into the body of the mark</p>
            </div>
            <ol className="build-track mt-10 border-t-2 border-carbon max-[899px]:gap-y-[45svh]">
              {MODULES.map((m, i) => (
                <li key={m.n} className="step border-r-2 border-carbon p-5 md:p-7 bg-orange" style={{ "--i": i } as CSSProperties}>
                  <div className="flex items-center justify-between">
                    <span className="label">Module {m.n}</span>
                    <span className="h-5 w-5 border-2 border-carbon" style={{ background: m.c }} aria-hidden />
                  </div>
                  <h3 className="mt-8 font-display text-3xl md:text-4xl font-semibold leading-none tracking-tight">{m.name}</h3>
                  <p className="mt-4 leading-snug">{m.body}</p>
                  <span className="step-bar mt-6 block h-[3px] bg-carbon" style={{ "--i": i } as CSSProperties} aria-hidden />
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 05 — SCALE */}
        <section id="scale" data-chapter style={vars(4)} className="min-h-[240svh] px-5 md:px-8">
          <div className="sticky top-0 flex min-h-svh flex-col justify-between pt-24 pb-8">
            <div className="grid gap-6 md:grid-cols-2">
              <h2 className="display t-huge bg-lime p-4 -m-4 justify-self-start">
                <span className="block" data-split>Scale.</span>
                <span className="block serif text-[0.5em] leading-[1.05] tracking-tight" data-split>One mark, then a colony.</span>
              </h2>
              <p className="text-xl leading-snug max-w-[34ch] md:justify-self-end md:text-right self-start bg-lime p-4" data-rise>
                Ants scale by coordination, not by getting bigger. So do good systems: identical, stateless units, infrastructure as code, and pipelines that ship the same thing every time.
              </p>
            </div>
            <div className="slab-m">
              <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t-2 border-carbon">
                {PIPELINE.map((p, i) => (
                  <li key={p} className="step border-r-2 border-b-2 lg:border-b-0 border-carbon p-4 bg-lime" style={{ "--i": i } as CSSProperties}>
                    <span className="label">{String(i + 1).padStart(2, "0")}</span>
                    <p className="mt-3 font-display text-2xl font-semibold tracking-tight">{p}</p>
                    <span className="step-bar mt-4 block h-[3px] bg-carbon" style={{ "--i": i } as CSSProperties} aria-hidden />
                  </li>
                ))}
              </ol>
              <p className="label bg-lime pt-4 pb-1">Cloud engineering · Distributed systems · Containers · IaC · CI/CD · Observability</p>
            </div>
          </div>
        </section>

        {/* 06 — EXPERIMENT */}
        <section id="experiment" data-chapter style={vars(5)} className="min-h-[200svh] px-5 md:px-8 pt-28 pb-24">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display t-huge">
              <span className="block" data-split>PipraLab</span>
              <span className="block serif text-lime" data-split>Labs.</span>
            </h2>
            <p className="numeral text-orange hidden md:block" data-weight aria-hidden>06</p>
          </div>
          <p className="mt-8 max-w-[40ch] text-xl leading-snug" data-rise>
            Same parts, new arrangements. The lab is where we take our own work apart to see what else it can become.
          </p>
          <div className="mt-[38svh] grid gap-y-16 md:grid-cols-12">
            {LABS.map((l, i) => (
              <article
                key={l.k}
                data-rise
                className={`slab-m border-t-2 border-paper pt-5 md:col-span-5 ${["md:col-start-1", "md:col-start-8 md:mt-40", "md:col-start-2", "md:col-start-7 md:mt-24"][i]}`}
              >
                <p className="label text-lime">Track {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-4xl md:text-5xl font-semibold tracking-tight leading-none">{l.k}</h3>
                <p className="mt-4 text-lg leading-snug text-paper/85">{l.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 07 — CREATE TOGETHER */}
        <section id="together" data-chapter style={vars(6)} className="px-5 md:px-8 pt-28 pb-10">
          <div className="min-h-[80svh] flex flex-col justify-end">
            <p className="numeral text-pipra" data-weight aria-hidden>07</p>
            <h2 className="display t-mega mt-4">
              <span className="block" data-split>Create</span>
              <span className="block serif text-pipra pl-[10vw]" data-split>together.</span>
            </h2>
          </div>
          <div className="fallback-only mt-10 w-[min(60vw,520px)]"><Logo variant="brand" className="w-full h-auto" /></div>
          <div className="mt-20 grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="slab-m">
              <p className="text-2xl leading-snug max-w-[24ch]" data-rise>
                Tell us what you’re building. A person reads every brief and replies with questions, not a sales deck.
              </p>
              <p className="mt-6 label">{CONTACT_EMAIL}</p>
            </div>
            <ContactForm />
          </div>
          <footer className="mt-32 flex flex-col gap-6 border-t-2 border-carbon pt-6 md:flex-row md:items-end md:justify-between">
            <p className="display t-big">
              Build. <span className="serif">Automate.</span> Scale.
            </p>
            <nav aria-label="Services" className="label flex flex-col gap-1 md:text-right">
              <Link href="/services" className="underline underline-offset-4 mb-1">All services</Link>
              {SERVICES.map((sv) => (
                <Link key={sv.slug} href={`/services/${sv.slug}`} className="hover:underline underline-offset-4">{sv.name}</Link>
              ))}
            </nav>
            <div className="label flex flex-col gap-1 md:text-right">
              <span>Intelligence in Motion</span>
              <span>pipralab.com · © 2026 PipraLab</span>
            </div>
          </footer>
        </section>
      </main>
    </>
  );
}
