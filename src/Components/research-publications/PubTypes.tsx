import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, File, FileText, Star, Users, type LucideIcon } from "lucide-react";

interface PubType {
  icon: LucideIcon;
  title: string;
  count: string;
  href: string;
}

const TYPES: PubType[] = [
  { icon: FileText, title: "Policy Brief", count: "120+ Publications", href: "/research/policy-briefs" },
  { icon: File, title: "Research Reports", count: "120+ Publications", href: "/research/reports" },
  { icon: Users, title: "Technical Papers", count: "120+ Publications", href: "/research/technical-papers" },
  { icon: BarChart3, title: "Annual Reports", count: "120+ Publications", href: "/research/annual-reports" },
];

export default function PubTypes() {
  return (
    <section className="relative isolate px-5 pb-20 pt-12 sm:px-6 lg:px-0 lg:pb-28 lg:pt-16">
      <div className="mx-auto lg:w-[min(1280px,88.9vw)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[color:var(--emerald)] lg:text-sm">
              <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
              Browse by Category
            </span>
            <h2 className="mt-4 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-[#16233B] lg:mt-6 lg:text-[clamp(36px,3.34vw,48px)] lg:leading-[1.1]">
              Explore by Publication Type
            </h2>
            <span className="mt-5 block h-[3px] w-[60px] rounded-full bg-[color:var(--emerald)]" />
            <p className="mt-5 max-w-[470px] text-base leading-6 text-[color:var(--body)] lg:text-lg lg:leading-[1.75] lg:tracking-[-0.02em]">
              Browse research tailored to your interests and discover insights
              across our key knowledge products.
            </p>
          </div>
          <Link
            href="/research/library"
            className="inline-flex h-12 w-fit items-center gap-2 rounded-lg border border-[color:var(--emerald)] px-5 text-sm font-medium text-[color:var(--emerald)] transition-colors hover:bg-emerald-50"
          >
            View all Publications
            <ArrowRight size={16} />
          </Link>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TYPES.map((t) => {
            const Icon = t.icon;
            return (
              <li key={t.title}>
                <Link
                  href={t.href}
                  className="group relative flex h-[283px] flex-col justify-between overflow-hidden rounded-3xl bg-[#0A3D1F] p-6 text-white"
                >
                  <Image
                    src="/images/publications/type-bg.png"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 100vw"
                    className="-z-0 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/55 via-[#0A3D1F]/55 to-[#0A3D1F]/70" />
                  <div className="relative">
                    <Icon size={26} strokeWidth={1.5} />
                    <h3 className="mt-5 text-xl font-medium">{t.title}</h3>
                    <p className="mt-2 text-sm">{t.count}</p>
                  </div>
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-[color:var(--emerald)] transition-transform group-hover:translate-x-1">
                    <ArrowRight size={22} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Partner banner */}
        <div className="relative mt-8 overflow-hidden rounded-[28px] bg-[#0A3D1F] shadow-[0px_28px_64px_rgba(12,25,48,0.18)]">
          <Image
            src="/images/publications/cta-bg.png"
            alt=""
            fill
            sizes="1280px"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#0A3D1F] via-[#0A3D1F]/80 to-transparent" />
          <div className="relative flex flex-col gap-8 p-6 sm:p-8 lg:min-h-[253px] lg:flex-row lg:items-center lg:justify-between lg:px-[clamp(32px,4.5vw,64px)]">
            <div className="flex items-start gap-5 lg:max-w-[760px]">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[color:var(--emerald)] text-white lg:h-16 lg:w-16">
                <Star size={28} strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="text-2xl font-medium leading-[1.25] text-white lg:text-[clamp(26px,2.5vw,36px)]">
                  Let&apos;s Build Africa&apos;s
                  <br />
                  Future Together
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/85 lg:text-base">
                  Partner with ACRIDC to transform research into practical
                  solutions that strengthen communities, influence policy, and
                  create lasting impact across Africa.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:shrink-0 lg:self-end lg:pb-8">
              <Link
                href="/contact"
                className="inline-flex h-14 items-center justify-center gap-3 rounded-lg border border-white/80 px-6 text-base font-medium text-white transition-colors hover:bg-white/10"
              >
                Contact Us
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/partner-with-us"
                className="inline-flex h-14 items-center justify-center gap-3 rounded-lg bg-[color:var(--emerald)] px-6 text-base font-medium text-white transition-colors hover:brightness-90"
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
