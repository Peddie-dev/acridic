import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  ClipboardList,
  Globe,
  Heart,
  Users,
  type LucideIcon,
} from "lucide-react";

interface Stat {
  icon: LucideIcon;
  value: string;
  label: string;
  description: string;
}

const STATS: Stat[] = [
  {
    icon: ClipboardList,
    value: "250+",
    label: "Policies Influenced",
    description: "Evidence supporting better policy decisions.",
  },
  {
    icon: Globe,
    value: "60+",
    label: "Partners & Collaborators",
    description: "Working together to create lasting impact.",
  },
  {
    icon: Users,
    value: "35+",
    label: "Countries Reached",
    description: "Delivering solutions across the continent.",
  },
  {
    icon: Heart,
    value: "1.2M+",
    label: "Lives Impacted",
    description: "Creating lasting changes to communities.",
  },
];

export default function ImpactHero() {
  return (
    <section className="relative isolate lg:-mt-[128px]">
      <div className="relative">
      {/* Full hero composition (photo, map and curved shapes are all in the image).
          It stops above the bottom of the stats card, which overlaps it. */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[402px] overflow-hidden bg-white lg:top-0 lg:h-full lg:rounded-b-[32px]">
        <Image
          src="/images/research-impact-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[80%_center] lg:object-center"
        />
      </div>

      <div className="mx-auto px-5 pb-[402px] pt-12 sm:px-6 lg:min-h-[clamp(540px,47vw,677px)] lg:w-[min(1247px,86.6vw)] lg:px-0 lg:pb-24 lg:pt-[clamp(112px,10.3vw,148px)]">
        <nav
          aria-label="Breadcrumb"
          className="hidden items-center gap-2 text-sm text-slate-600 lg:flex"
        >
          <Link href="/" className="hover:text-[color:var(--emerald)]">
            Home
          </Link>
          <ChevronRight size={12} className="text-slate-400" />
          <Link href="/research" className="hover:text-[color:var(--emerald)]">
            Research
          </Link>
          <ChevronRight size={12} className="text-slate-400" />
          <span className="font-medium text-[color:var(--emerald)]">
            Research Impact
          </span>
        </nav>

        <span className="mt-0 flex items-center gap-2 text-xs font-medium tracking-[0.04em] lg:text-sm lg:uppercase lg:tracking-wide text-[color:var(--emerald)] lg:mt-[clamp(36px,4vw,58px)]">
          <span>•</span>
          Research Impact
        </span>

        <h1 className="mt-3 text-[clamp(28px,7.8vw,34px)] font-bold leading-[1.22] tracking-tight text-[color:var(--heading)] sm:text-[2.6rem] lg:text-[clamp(40px,3.61vw,52px)] lg:leading-[1.08]">
          Evidence That{" "}
          <br className="hidden lg:block" />
          <span className="text-[color:var(--emerald)]">
            Creates Real Change.
          </span>
        </h1>

        <p className="mt-4 max-w-[510px] text-base leading-6 lg:mt-6 lg:text-[clamp(16px,1.25vw,18px)] lg:leading-[1.78] text-[color:var(--body)]">
          Our research informs policies, strengthens institutions, and
          improves lives across Africa. Together, we transform knowledge into
          measurable impact.
        </p>

        <div className="mt-8 flex flex-col items-stretch gap-5 lg:mt-9 lg:flex-row lg:items-center lg:gap-[clamp(16px,2.5vw,36px)]">
          <Link
            href="/our-work"
            className="flex h-14 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[color:var(--emerald)] px-5 py-3 text-base font-medium lg:w-auto lg:rounded-lg text-white transition-colors hover:brightness-90"
          >
            <span className="lg:hidden">Explore our Research</span>
            <span className="hidden lg:inline">Explore Our Work</span>
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/research/publications"
            className="flex h-14 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[color:var(--navy)] bg-white/80 px-5 py-3 text-base font-medium lg:w-auto lg:rounded-lg text-[color:var(--heading)] backdrop-blur transition-colors hover:bg-white"
          >
            View Publications
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>
      </div>
      <div className="mx-auto px-5 sm:px-6 lg:w-[min(1247px,86.6vw)] lg:px-0">
        {/* Stats card, overlapping the bottom of the hero image */}
        <div className="-mt-[184px] rounded-[28px] border border-white/70 bg-gradient-to-br from-white/85 via-emerald-50/70 to-white/80 px-0 py-5 shadow-xl shadow-slate-900/5 backdrop-blur-md lg:-mt-10 lg:py-10 relative overflow-hidden">
          <ul className="no-scrollbar flex snap-x overflow-x-auto lg:grid lg:grid-cols-4 lg:overflow-visible">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <li
                  key={stat.label}
                  className={`flex w-[216px] shrink-0 snap-start flex-col items-center px-2 text-center lg:w-auto lg:px-4 ${
                    i > 0 ? "border-l border-slate-200/80" : ""
                  }`}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-[color:var(--emerald)]">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <span className="mt-6 text-[40px] lg:text-[2.75rem] font-bold leading-none tracking-tight text-[color:var(--heading)]">
                    {stat.value}
                  </span>
                  <span className="mt-3 text-base font-semibold lg:mt-4 text-[color:var(--emerald)]">
                    {stat.label}
                  </span>
                  <span className="mt-2 max-w-[200px] text-sm lg:text-[15px] leading-snug text-[color:var(--body)]">
                    {stat.description}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
