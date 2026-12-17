import type { Metadata } from "next";
import Link from "next/link";
import { SERVICE_PAGES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services — AI agents, automation, software, SaaS, cloud & DevOps | PipraLab",
  description: "PipraLab builds AI agents, automates business operations, develops custom software and SaaS products, and engineers cloud infrastructure and DevOps pipelines. Typical timelines and prices for each.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <main className="px-5 md:px-8">
      <section className="py-16 md:py-24">
        <p className="label">Services</p>
        <h1 className="display t-huge mt-6 max-w-[14ch]">
          Six ways we <span className="serif">move</span> the work.
        </h1>
        <p className="mt-8 max-w-[52ch] text-xl leading-snug">
          PipraLab is a software and AI studio. We build AI agents and automations, custom software and SaaS products, and the cloud and DevOps foundations they run on. Each page below says what we build, who it suits, how we work, and what it typically costs.
        </p>
      </section>
      <ol className="border-t-2 border-carbon">
        {SERVICE_PAGES.map((s) => (
          <li key={s.slug} className="border-b-2 border-carbon">
            <Link href={`/services/${s.slug}`} className="group grid gap-4 py-8 md:grid-cols-[6rem_1fr_minmax(0,28rem)_3rem] md:items-baseline hover:bg-lime transition-colors md:px-4 -mx-5 px-5 md:mx-0">
              <span className="label">{s.n}</span>
              <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight leading-none">{s.name}</h2>
              <p className="leading-snug opacity-85">{s.title}.</p>
              <span aria-hidden className="text-3xl transition-transform group-hover:translate-x-2">→</span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="h-24" />
    </main>
  );
}
