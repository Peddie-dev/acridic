import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

interface Res { title: string; description: string; tag: string; size: string; photo: string; href: string }

// TODO: replace with the real resources
const base = { title: "Research Methods Toolkit", description: "Practical guidance for conducting high-quality research.", tag: "Guide", size: "PDF.4.2MB", href: "#" };
const RESOURCES: Res[] = [
  { ...base, photo: "/images/resource-library/r1.png" },
  { ...base, photo: "/images/resource-library/r2.png" },
  { ...base, photo: "/images/resource-library/r3.png" },
  { ...base, photo: "/images/resource-library/r4.png" },
  { ...base, photo: "/images/resource-library/r5.png" },
  { ...base, photo: "/images/resource-library/r6.png" },
];

export default function ResLatest() {
  return (
    <section id="latest" className="relative isolate px-5 pb-20 pt-6 sm:px-6 lg:px-0 lg:pb-28">
      <div className="mx-auto lg:w-[min(1280px,88.9vw)]">
        <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.04em] text-[color:var(--emerald)]">
          <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
          Our Research Areas
        </span>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2 className="mt-4 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#16233B] lg:text-[clamp(34px,3.34vw,48px)]">
              Latest Resources
            </h2>
            <span className="mt-4 block h-[3px] w-[50px] rounded-full bg-[color:var(--emerald)]" />
            <p className="mt-6 max-w-[420px] text-base leading-7 text-[color:var(--body)]">
              Explore our latest tools, datasets, templates, and learning
              resources designed to support evidence-based research and
              informed decision-making.
            </p>
          </div>
          <Link href="/research/publications" className="flex w-fit items-center gap-2 text-xs font-medium text-[color:var(--emerald)] hover:underline lg:mt-16 lg:mr-8">
            View All Case Studies
            <ArrowRight size={14} />
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {RESOURCES.map((r, i) => (
            <li key={i}>
              <Link href={r.href} className="flex gap-4 rounded-3xl border border-[#E2E8F0] bg-white p-[10px] shadow-[0px_10px_40px_rgba(15,23,42,0.04)]">
                <div className="relative h-[150px] w-[124px] shrink-0 overflow-hidden rounded-2xl bg-slate-200">
                  <Image src={r.photo} alt={r.title} fill sizes="124px" className="object-cover" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col py-1 pr-2">
                  <span className="w-fit rounded-full bg-[rgba(22,163,74,0.12)] px-3 py-0.5 text-[9px] font-semibold uppercase text-[color:var(--emerald)]">{r.tag}</span>
                  <h3 className="mt-2 text-[15px] font-semibold text-[#16233B]">{r.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#64748B]">{r.description}</p>
                  <div className="mt-auto flex items-center justify-between gap-2 text-xs">
                    <span className="flex items-center gap-1.5 text-[#64748B]"><FileText size={16} className="text-red-500" />{r.size}</span>
                    <span className="flex items-center gap-1.5 font-medium text-[color:var(--emerald)]">Download <ArrowRight size={13} /></span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-6 rounded-3xl border border-[#E2E8F0] bg-[#F1F9F5] p-6 shadow-[0px_20px_50px_rgba(15,23,42,0.06)] lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-8">
          <div>
            <span className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.04em] text-[color:var(--emerald)]">
              <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
              Stay Connected
            </span>
            <h3 className="mt-3 text-xl font-semibold text-[#16233B] lg:text-2xl">Discover Knowledge that Drives Impact</h3>
            <p className="mt-3 text-sm text-[color:var(--body)]">Get the latest resources, tools and updates from our research community.</p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-center">
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex h-12 min-w-[150px] items-center justify-center gap-3 rounded-lg border border-[color:var(--emerald)] bg-white/40 px-5 text-sm font-medium text-[color:var(--emerald)] hover:bg-white">
                Contact Us <ArrowRight size={16} />
              </Link>
              <Link href="/partner-with-us" className="inline-flex h-12 min-w-[150px] items-center justify-center gap-3 rounded-lg bg-[color:var(--emerald)] px-5 text-sm font-medium text-white hover:brightness-90">
                Become a Partner <ArrowRight size={16} />
              </Link>
            </div>
            <p className="text-xs text-[#64748B]">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
