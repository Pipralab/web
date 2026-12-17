import Link from "next/link";
import Logo from "@/components/Logo";
import { CONTACT_EMAIL } from "@/lib/inquiry";
import { SERVICE_PAGES } from "@/lib/services";

// Plain, fast, crawlable pages: no WebGL, no scroll choreography. Same type and colour system.
export default function ServicesLayout({ children }: LayoutProps<"/services">) {
  return (
    <div className="min-h-svh bg-paper text-carbon" style={{ "--bg": "#F2F1EB", "--ink": "#151515" } as React.CSSProperties}>
      <header className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b-2 border-carbon bg-paper px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="PipraLab home">
          <Logo className="h-7 w-auto" />
          <span className="font-display text-xl font-semibold tracking-tight">PipraLab</span>
        </Link>
        <nav className="flex items-center gap-5" aria-label="Main">
          <Link href="/services" className="label hidden sm:inline hover:underline underline-offset-4">Services</Link>
          <Link href="/#together" className="label border-2 border-current px-3 py-2 hover:bg-carbon hover:text-paper transition-colors">Start a project</Link>
        </nav>
      </header>
      {children}
      <footer className="border-t-2 border-carbon px-5 py-10 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="display t-big">
              Build. <span className="serif">Automate.</span> Scale.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-4 inline-block label underline underline-offset-4">{CONTACT_EMAIL}</a>
          </div>
          <nav aria-label="Services">
            <p className="label mb-3 opacity-70">Services</p>
            <ul className="grid gap-1.5">
              {SERVICE_PAGES.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:underline underline-offset-4">{s.name}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-10 label opacity-70">pipralab.com · © 2026 PipraLab</p>
      </footer>
    </div>
  );
}
