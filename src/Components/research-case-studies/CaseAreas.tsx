import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, File, FileText, Sun, Users, type LucideIcon } from "lucide-react";

const AREAS: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: FileText, title: "Agriculture", description: "Supporting Resilient Food Systems And Rural Development" },
  { icon: Users, title: "Health", description: "Advancing Resilient And Inclusive Healthcare." },
  { icon: BarChart3, title: "Climate & Environment", description: "Promoting Sustainability And Climate Resilience." },
  { icon: File, title: "Governance", description: "Strengthening Institutions And Public Policy." },
];

export default function CaseAreas() {
  return (
    <section className="relative isolate px-5 pb-20 pt-10 sm:px-6 lg:px-0 lg:pb-28 lg:pt-14">
      <div aria-hidden className="pointer-events-none absolute right-[14%] top-8 -z-10 hidden h-[130px] w-[110px] opacity-50 xl:block">
        <Image src="/images/dotted-africa.png" alt="" fill sizes="110px" className="object-contain" />
      </div>
      <div className="mx-auto lg:w-[min(1280px,88.9vw)]">
        <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.04em] text-[color:var(--emerald)]">
          <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
          Impact Areas
        </span>
        <h2 className="mt-4 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#16233B] lg:text-[clamp(34px,3.34vw,48px)]">
          Creating Change Across Africa
        </h2>
        <span className="mt-4 block h-[3px] w-[50px] rounded-full bg-[color:var(--emerald)]" />
        <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[560px] text-base leading-7 text-[color:var(--body)]">
            Our case studies demonstrate how research partnerships generate
            measurable outcomes across multiple development sectors.
          </p>
          <Link href="/research/areas" className="inline-flex h-10 w-fit items-center gap-2 rounded-lg border border-[color:var(--emerald)] px-4 text-xs font-medium text-[color:var(--emerald)] hover:bg-emerald-50">
            View all Sectors <ArrowRight size={14} />
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6 lg:grid-cols-4">
          {AREAS.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <Link href="/research/areas" className="group relative flex h-[212px] flex-col justify-between overflow-hidden rounded-3xl bg-[#0A3D1F] p-5 text-white">
                <Image src="/images/case-studies/area-bg.png" alt="" fill sizes="(min-width:1024px) 25vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/35 to-black/55" />
                <div className="relative">
                  <Icon size={24} strokeWidth={1.5} />
                  <h3 className="mt-4 text-lg font-medium">{title}</h3>
                  <p className="mt-2 max-w-[220px] text-xs leading-[18px] text-white/95">{description}</p>
                </div>
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-[color:var(--emerald)] transition-transform group-hover:translate-x-1">
                  <ArrowRight size={18} />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="relative mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F5A2C] via-[#0A4521] to-[#04290F] shadow-[0px_28px_64px_rgba(12,25,48,0.18)]">
          <div aria-hidden className="pointer-events-none absolute -right-[2%] top-[-15%] h-[130%] w-[32%] opacity-40 [filter:brightness(2)]">
            <Image src="/images/dotted-africa.png" alt="" fill sizes="420px" className="object-contain" />
          </div>
          <div className="relative flex flex-col gap-8 p-6 sm:p-8 lg:min-h-[190px] lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <div className="flex items-start gap-5 lg:max-w-[600px]">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[color:var(--emerald)] text-white">
                <Sun size={26} strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="text-xl font-medium text-white lg:text-2xl">Every Success Story Begins With Evidence</h3>
                <p className="mt-3 text-sm leading-6 text-white/85">
                  Explore how research is transforming communities, influencing
                  policy, and creating sustainable development across Africa.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:shrink-0">
              <Link href="/contact" className="inline-flex h-12 items-center gap-3 rounded-lg border border-white/70 px-5 text-sm font-medium text-white hover:bg-white/10">
                Contact Us <ArrowRight size={16} />
              </Link>
              <Link href="/partner-with-us" className="inline-flex h-12 items-center gap-3 rounded-lg bg-white px-5 text-sm font-medium text-[color:var(--emerald)] hover:bg-emerald-50">
                Become a Partner <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
