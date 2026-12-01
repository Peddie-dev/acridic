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
      <div className="absolute inset-x-0 top-0 -z-10 h-full overflow-hidden rounded-b-[32px] bg-white">
        <Image
          src="/images/research-impact-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="mx-auto px-4 pb-14 pt-10 sm:px-6 lg:h-[677px] lg:w-[min(1247px,86.6vw)] lg:px-0 lg:pb-0 lg:pt-[148px]">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm text-slate-600"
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

        <span className="mt-10 flex items-center gap-2 text-sm font-medium uppercase tracking-wide text-[color:var(--emerald)] lg:mt-[58px]">
          <span>•</span>
          Research Impact
        </span>

        <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-[color:var(--heading)] sm:text-[2.6rem] lg:text-[52px] lg:leading-[56px]">
          Evidence That
          <br />
          <span className="text-[color:var(--emerald)]">
            Creates Real Change.
          </span>
        </h1>

        <p className="mt-6 max-w-[510px] text-[15px] leading-[1.75] lg:text-lg lg:leading-8 text-[color:var(--body)]">
          Our research informs policies, strengthens institutions, and
          improves lives across Africa. Together, we transform knowledge into
          measurable impact.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4 lg:mt-9 lg:gap-9">
          <Link
            href="/our-work"
            className="flex items-center gap-2 whitespace-nowrap rounded-lg bg-[color:var(--emerald)] px-5 py-3 text-base font-medium lg:h-14 text-white transition-colors hover:brightness-90"
          >
            Explore Our Work
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/research/publications"
            className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-[color:var(--heading)] bg-white/80 px-5 py-3 text-base font-medium lg:h-14 text-[color:var(--heading)] backdrop-blur transition-colors hover:bg-white"
          >
            View Publications
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>
      </div>
      <div className="mx-auto px-4 sm:px-6 lg:w-[min(1247px,86.6vw)] lg:px-0">
        {/* Stats card, overlapping the bottom of the hero image */}
        <div className="mt-8 rounded-[28px] border border-white/70 bg-gradient-to-br from-white/85 via-emerald-50/70 to-white/80 px-4 py-10 shadow-xl shadow-slate-900/5 backdrop-blur-md sm:px-8 lg:-mt-20 relative">
          <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <li
                  key={stat.label}
                  className={`flex flex-col items-center px-4 text-center ${
                    i > 0 ? "lg:border-l lg:border-slate-200/80" : ""
                  }`}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-[color:var(--emerald)]">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <span className="mt-6 text-[2.75rem] font-bold leading-none tracking-tight text-[color:var(--heading)]">
                    {stat.value}
                  </span>
                  <span className="mt-4 text-base font-semibold text-[color:var(--emerald)]">
                    {stat.label}
                  </span>
                  <span className="mt-2 max-w-[210px] text-[15px] leading-snug text-[color:var(--body)]">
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
