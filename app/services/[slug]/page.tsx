import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CONTACT_EMAIL } from "@/lib/inquiry";
import { PROCESS_INTRO, SERVICE_PAGES, findService } from "@/lib/services";

const SITE = "https://pipralab.com";

export const generateStaticParams = () => SERVICE_PAGES.map((s) => ({ slug: s.slug }));

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = findService((await props.params).slug);
  if (!s) return {};
  return {
    title: `${s.title} | PipraLab`,
    description: s.answer.slice(0, 158).replace(/\s\S*$/, "") + "…",
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.name} — PipraLab`, description: s.title, type: "website" },
  };
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const s = findService((await props.params).slug);
  if (!s) notFound();
  const url = `${SITE}/services/${s.slug}`;
  const others = SERVICE_PAGES.filter((o) => o.slug !== s.slug);

  // Structured data: lets search engines and AI assistants read the offer and the FAQ directly.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.name,
        serviceType: s.name,
        description: s.answer,
        url,
        provider: { "@type": "Organization", name: "PipraLab", url: SITE, email: CONTACT_EMAIL },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${s.name} engagements`,
          itemListElement: s.engagements.map((e) => ({ "@type": "Offer", name: e.name, description: `${e.d} Typical timeline: ${e.time}. Typical price: ${e.price}.` })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "PipraLab", item: SITE },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
          { "@type": "ListItem", position: 3, name: s.name, item: url },
        ],
      },
    ],
  };

  return (
    <main className="px-5 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <nav aria-label="Breadcrumb" className="label pt-8 flex gap-2 opacity-80">
        <Link href="/services" className="hover:underline underline-offset-4">Services</Link>
        <span aria-hidden>/</span>
        <span aria-current="page">{s.name}</span>
      </nav>

      {/* direct answer first: what, for whom */}
      <header className="grid gap-10 py-12 md:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
        <div>
          <p className="label">Service {s.n}</p>
          <h1 className="display t-big mt-5">{s.title}</h1>
        </div>
        <p className="text-xl leading-snug">{s.answer}</p>
      </header>

      <Section n="01" title="What we build">
        <ul className="grid sm:grid-cols-2 border-t-2 border-carbon">
          {s.build.map((b) => (
            <li key={b.t} className="border-b-2 border-carbon py-6 sm:odd:pr-8 sm:even:pl-8 sm:odd:border-r-2">
              <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight leading-tight">{b.t}</h3>
              <p className="mt-2 leading-snug opacity-85">{b.d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section n="02" title="Who it’s for">
        <ul className="grid gap-3">
          {s.forWho.map((w) => (
            <li key={w} className="flex gap-4 text-xl leading-snug">
              <span aria-hidden className="mt-2.5 h-3 w-3 shrink-0 bg-orange border-2 border-carbon" />
              {w}
            </li>
          ))}
        </ul>
      </Section>

      <Section n="03" title="How we work">
        <p className="mb-6 max-w-[60ch] opacity-85">{PROCESS_INTRO}</p>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 border-t-2 border-carbon">
          {s.process.map((p, i) => (
            <li key={p.t} className="border-b-2 lg:border-b-0 lg:border-r-2 last:border-r-0 border-carbon py-6 lg:px-5 lg:first:pl-0">
              <span className="label">Step {i + 1}</span>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{p.t}</h3>
              <p className="mt-2 leading-snug opacity-85">{p.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 label">Typical stack: {s.stack.join(" · ")}</p>
      </Section>

      <Section n="04" title="Timelines and prices">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="sr-only">Typical {s.name} engagements with timeline and price range</caption>
            <thead>
              <tr className="border-y-2 border-carbon label">
                <th scope="col" className="py-3 pr-4 font-medium">Engagement</th>
                <th scope="col" className="py-3 pr-4 font-medium">Timeline</th>
                <th scope="col" className="py-3 pr-4 font-medium">Typical price (USD)</th>
                <th scope="col" className="py-3 font-medium">Includes</th>
              </tr>
            </thead>
            <tbody>
              {s.engagements.map((e) => (
                <tr key={e.name} className="border-b-2 border-carbon align-top">
                  <th scope="row" className="py-5 pr-4 font-display text-xl font-semibold tracking-tight">{e.name}</th>
                  <td className="py-5 pr-4 whitespace-nowrap">{e.time}</td>
                  <td className="py-5 pr-4 whitespace-nowrap font-display text-xl font-semibold">{e.price}</td>
                  <td className="py-5 leading-snug opacity-85">{e.d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm opacity-75">Ranges, not quotes. Your fixed estimate follows discovery. Third-party costs (cloud, AI model usage, licences) are billed at cost and estimated up front.</p>
      </Section>

      <Section n="05" title="Questions people ask">
        <div className="border-t-2 border-carbon">
          {s.faqs.map((f) => (
            <details key={f.q} className="group border-b-2 border-carbon">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-display text-xl md:text-2xl font-semibold tracking-tight leading-snug [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span aria-hidden className="mt-1 text-2xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[68ch] pb-6 text-lg leading-snug">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <section className="-mx-5 md:-mx-8 mt-8 bg-carbon px-5 py-16 text-paper md:px-8 md:py-24" style={{ "--bg": "#151515", "--ink": "#F2F1EB" } as React.CSSProperties}>
        <h2 className="display t-big max-w-[16ch]">
          Let’s talk <span className="serif text-lime">{s.name}</span>.
        </h2>
        <p className="mt-6 max-w-[48ch] text-xl leading-snug opacity-90">Tell us what you’re building. A person reads every brief and replies personally.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/#together" className="btn-solid !bg-lime !text-carbon !border-lime">Start a project <span aria-hidden>→</span></Link>
          <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(s.name + " project")}`} className="btn-line">{CONTACT_EMAIL}</a>
        </div>
      </section>

      <nav aria-label="Other services" className="py-14">
        <p className="label mb-4">Other services</p>
        <ul className="flex flex-wrap gap-2">
          {others.map((o) => (
            <li key={o.slug}><Link href={`/services/${o.slug}`} className="chip hover:bg-lime">{o.name}</Link></li>
          ))}
        </ul>
      </nav>
    </main>
  );
}

function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 border-t-2 border-carbon py-12 md:py-16 lg:grid-cols-[minmax(0,16rem)_1fr]">
      <h2 className="flex gap-3 items-baseline lg:flex-col lg:gap-2">
        <span className="label">{n}</span>
        <span className="font-display text-3xl font-semibold tracking-tight">{title}</span>
      </h2>
      <div>{children}</div>
    </section>
  );
}
