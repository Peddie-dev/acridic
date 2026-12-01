import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Droplet,
  GraduationCap,
  Heart,
  Landmark,
  ThumbsUp,
  Watch,
  type LucideIcon,
} from "lucide-react";

interface Area {
  icon: LucideIcon;
  title: string;
  description: string;
}

const AREAS: Area[] = [
  {
    icon: Droplet,
    title: "Agriculture & Food Systems",
    description:
      "Advancing sustainable agriculture, food security, resilient farming systems.",
  },
  {
    icon: BarChart3,
    title: "Economic Development",
    description:
      "Promoting inclusive economic growth, regional trade and entrepreneurship.",
  },
  {
    icon: GraduationCap,
    title: "Education & Human Capital",
    description:
      "Strengthening education systems, workforce development, and lifelong learning.",
  },
  {
    icon: Droplet,
    title: "Environment & Natural Resources",
    description:
      "Supporting climate resilience, environmental conservation, and sustainable natural resources.",
  },
  {
    icon: Heart,
    title: "Health & Social Wellbeing",
    description:
      "Improving public health systems, community wellbeing, and equitable access to healthcare.",
  },
  {
    icon: Landmark,
    title: "Governance & Policy",
    description:
      "Strengthening governance, public institutions, and evidence-informed policymaking.",
  },
  {
    icon: Watch,
    title: "Innovation, Technology & Data",
    description:
      "Harnessing innovation, digital technologies, and data-driven research.",
  },
  {
    icon: ThumbsUp,
    title: "Peace, Resilience & Inclusion",
    description:
      "Promoting peaceful societies, social inclusion, and resilient communities.",
  },
];

export default function ApproachSection() {
  return (
    <section className="relative overflow-hidden bg-[#F6FBF8] px-5 py-12 sm:px-6 lg:py-20">
      {/* Faint Africa graphics: contour outline (left) and dotted (right) */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[5.7%] top-[7px] hidden h-[385px] w-[286px] opacity-70 xl:block"
      >
        <Image
          src="/images/africa-contour.png"
          alt=""
          fill
          sizes="286px"
          className="object-contain"
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute right-[5.5%] top-[19px] hidden h-[362px] w-[274px] opacity-60 xl:block"
      >
        <Image
          src="/images/dotted-africa.png"
          alt=""
          fill
          sizes="274px"
          className="object-contain"
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-[5%] hidden h-[479px] w-[478px] rounded-full bg-[radial-gradient(circle,rgba(22,163,74,0.07),transparent_70%)] lg:block"
      />

      <div className="relative mx-auto lg:w-[min(1280px,88.9vw)]">
        <div className="mx-auto max-w-[674px] text-center">
          <span className="flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.08em] lg:text-sm lg:tracking-[0.08em] text-[color:var(--emerald)]">
            <span>•</span>
            Our Research Approach
          </span>
          <h2 className="mt-4 text-[28px] font-bold leading-[1.18] tracking-tight text-[color:var(--heading)] sm:text-[2.6rem] lg:mt-6 lg:text-[clamp(40px,3.34vw,48px)] lg:leading-[1.1] lg:tracking-[-0.02em]">
            Impact Across Africa,{" "}
            <br className="hidden lg:block" />
            <span className="text-[color:var(--emerald)]">Changing Lives.</span>
          </h2>
          <span className="mx-auto mt-5 block h-[3px] w-[60px] rounded-full bg-[color:var(--emerald)] lg:mt-6" />
          <p className="mx-auto mt-6 text-base leading-6 text-[color:var(--body)] lg:mt-8 lg:max-w-[602px] lg:text-[18px] lg:leading-[1.75]">
            For more than a decade, ACRIDC has translated research into
            practical action. Through evidence-based solutions, strategic
            partnerships, and community engagement, we help shape policies,
            strengthen institutions, and improve livelihoods across Africa.
          </p>
        </div>

        <ul className="no-scrollbar -mx-5 mt-10 grid lg:mt-8 snap-x auto-cols-[300px] grid-flow-col grid-rows-2 gap-[26px] overflow-x-auto px-5 pb-3 lg:mx-0 lg:grid-flow-row lg:auto-cols-auto lg:grid-cols-4 lg:grid-rows-none lg:gap-[26px] lg:overflow-visible lg:px-0 lg:pb-0">
          {AREAS.map((area) => {
            const Icon = area.icon;
            return (
              <li key={area.title} className="snap-start">
                <Link
                  href="/research/areas"
                  className="group relative flex h-[280px] flex-col overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white p-6 pb-[42px] shadow-[0px_28px_64px_rgba(12,25,48,0.1)] transition-shadow hover:shadow-[0px_28px_64px_rgba(12,25,48,0.16)]"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] bg-[#EAF9EE] text-[color:var(--emerald)] shadow-[inset_0px_4px_16px_rgba(15,23,42,0.06)]">
                      <Icon size={28} strokeWidth={1.75} />
                    </span>
                    <h3 className="text-xl font-semibold leading-8 tracking-[-0.01em] text-[#16233B]">
                      {area.title}
                    </h3>
                  </div>
                  <p className="mt-6 text-base leading-7 text-[#64748B]">
                    {area.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-[9px] text-sm font-semibold text-[color:var(--emerald)]">
                    Learn More
                    <ArrowRight
                      size={19}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>

                  {/* Faint dotted-Africa watermark */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute bottom-[22px] right-[20px] h-[78px] w-[67px] opacity-40"
                  >
                    <Image
                      src="/images/dotted-africa.png"
                      alt=""
                      fill
                      sizes="48px"
                      className="object-contain"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
