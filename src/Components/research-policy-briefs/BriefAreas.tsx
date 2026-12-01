import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, File, FileText, Star, Users, type LucideIcon } from "lucide-react";

interface Area {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

const AREAS: Area[] = [
  { icon: FileText, title: "Agriculture", description: "Supporting Resilient Food Systems And Rural Development", href: "/research/areas" },
  { icon: File, title: "Governance", description: "Strengthening Institutions And Public Policy.", href: "/research/areas" },
  { icon: Users, title: "Health", description: "Advancing Resilient And Inclusive Healthcare.", href: "/research/areas" },
  { icon: BarChart3, title: "Climate & Environment", description: "Promoting Sustainability And Climate Resilience.", href: "/research/areas" },
];

export default function BriefAreas() {
  return (
    <section className="relative isolate px-5 pb-20 pt-12 sm:px-6 lg:px-0 lg:pb-28 lg:pt-16">
      <div aria-hidden className="pointer-events-none absolute right-[12%] top-10 -z-10 hidden h-[200px] w-[160px] opacity-50 xl:block">
        <Image src="/images/dotted-africa.png" alt="" fill sizes="160px" className="object-contain" />
      </div>

      <div className="mx-auto lg:w-[min(1280px,88.9vw)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[color:var(--emerald)] lg:text-sm">
              <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
              Browse by Theme
            </span>
            <h2 className="mt-4 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-[#16233B] lg:mt-6 lg:text-[clamp(36px,3.34vw,48px)] lg:leading-[1.1]">
              Explore Policy Areas
            </h2>
            <span className="mt-5 block h-[3px] w-[60px] rounded-full bg-[color:var(--emerald)]" />
            <p className="mt-5 max-w-[520px] text-base leading-6 text-[color:var(--body)] lg:text-lg lg:leading-[1.75] lg:tracking-[-0.02em]">
              Browse policy briefs across our key research themes and discover
              practical recommendations for sustainable development.
            </p>
          </div>
          <Link
            href="/research/publications"
            className="inline-flex h-12 w-fit items-center gap-2 rounded-lg border border-[color:var(--emerald)] px-5 text-sm font-medium text-[color:var(--emerald)] transition-colors hover:bg-emerald-50"
          >
            View all Publications
            <ArrowRight size={16} />
          </Link>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((a) => {
            const Icon = a.icon;
            return (
              <li key={a.title}>
                <Link
                  href={a.href}
                  className="group relative flex h-[283px] flex-col justify-between overflow-hidden rounded-3xl bg-[#0A3D1F] p-6 text-white"
                >
                  <Image
                    src="/images/publications/type-bg.png"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/55 via-[#0A3D1F]/55 to-[#0A3D1F]/70" />
                  <div className="relative">
                    <Icon size={26} strokeWidth={1.5} />
                    <h3 className="mt-5 text-xl font-medium">{a.title}</h3>
                    <p className="mt-2 max-w-[230px] text-sm leading-5 text-white/95">{a.description}</p>
                  </div>
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-[color:var(--emerald)] transition-transform group-hover:translate-x-1">
                    <ArrowRight size={22} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Newsletter-style banner */}
        <div className="relative mt-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0F5A2C] via-[#0A4521] to-[#04290F] shadow-[0px_28px_64px_rgba(12,25,48,0.18)]">
          <div aria-hidden className="pointer-events-none absolute -right-[4%] top-[-20%] h-[140%] w-[34%] opacity-40 [filter:brightness(2)]">
            <Image src="/images/dotted-africa.png" alt="" fill sizes="440px" className="object-contain" />
          </div>
          <div className="relative flex flex-col gap-8 p-6 sm:p-8 lg:min-h-[253px] lg:flex-row lg:items-center lg:justify-between lg:px-[clamp(32px,4.5vw,64px)]">
            <div className="flex items-start gap-5 lg:max-w-[640px]">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[color:var(--emerald)] text-white lg:h-16 lg:w-16">
                <Star size={28} strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="text-2xl font-medium leading-[1.25] text-white lg:text-[clamp(24px,2.3vw,32px)]">
                  Stay Informed. Shape Better Decisions.
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/85 lg:text-base">
                  Receive the latest policy briefs, evidence-based
                  recommendations, and research insights directly in your inbox.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:shrink-0">
              <Link
                href="/contact"
                className="inline-flex h-14 items-center justify-center gap-3 rounded-lg border border-white/70 px-6 text-base font-medium text-white transition-colors hover:bg-white/10"
              >
                Contact Us
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/partner-with-us"
                className="inline-flex h-14 items-center justify-center gap-3 rounded-lg bg-white px-6 text-base font-medium text-[color:var(--emerald)] transition-colors hover:bg-emerald-50"
              >
                Become a Partner
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
