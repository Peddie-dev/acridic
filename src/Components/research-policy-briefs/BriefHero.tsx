import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

export default function BriefHero() {
  return (
    <section className="relative isolate overflow-hidden lg:-mt-[128px] lg:min-h-[clamp(540px,47vw,677px)] lg:rounded-b-[32px]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-white">
        <Image
          src="/images/policy-briefs-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[75%_center] lg:object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/90 to-white/30 lg:bg-gradient-to-r lg:from-white lg:via-white/80 lg:to-transparent lg:[background-size:55%_100%] lg:bg-no-repeat" />
      </div>

      <div className="mx-auto px-5 pb-14 pt-12 sm:px-6 lg:w-[min(1280px,88.9vw)] lg:px-0 lg:pb-28 lg:pt-[clamp(112px,10.55vw,152px)]">
        <nav
          aria-label="Breadcrumb"
          className="hidden items-center gap-2 text-sm font-semibold tracking-[0.02em] text-[#64748B] lg:flex"
        >
          <Link href="/" className="hover:text-[color:var(--emerald)]">Home</Link>
          <ChevronRight size={18} />
          <Link href="/research" className="hover:text-[color:var(--emerald)]">Research</Link>
          <ChevronRight size={18} />
          <span className="text-[color:var(--emerald)]">Policy Briefs</span>
        </nav>

        <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[color:var(--emerald)] lg:mt-[clamp(40px,5.6vw,81px)] lg:text-sm">
          <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
          Policy Briefs
        </span>

        <h1 className="mt-3 max-w-[640px] text-[clamp(30px,8vw,34px)] font-bold leading-[1.22] tracking-[-0.02em] text-[#16233B] lg:mt-6 lg:text-[clamp(38px,3.34vw,48px)] lg:leading-[1.1]">
          Turning Research Into{" "}
          <br className="hidden lg:block" />
          <span className="text-[color:var(--emerald)]">Actionable Policy</span>
        </h1>

        <p className="mt-4 max-w-[440px] text-base leading-6 text-[color:var(--body)] lg:mt-8 lg:text-[clamp(16px,1.25vw,18px)] lg:leading-[1.75] lg:tracking-[-0.02em]">
          Our policy briefs translate evidence into concise recommendations
          that support informed decision-making, strengthen institutions, and
          accelerate sustainable development across Africa.
        </p>

        <div className="mt-8 flex flex-col gap-5 lg:mt-10 lg:flex-row lg:items-center lg:gap-[clamp(16px,2.5vw,36px)]">
          <Link
            href="#latest"
            className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[color:var(--emerald)] px-5 text-base font-medium text-white transition-colors hover:brightness-90 lg:w-auto lg:rounded-lg"
          >
            Explore Policy Briefs
            <ArrowRight size={20} />
          </Link>
          <Link
            href="/research/areas"
            className="flex h-14 w-full items-center justify-center rounded-xl border border-[color:var(--navy)] bg-white/80 px-5 text-base font-medium text-[color:var(--heading)] transition-colors hover:bg-white lg:w-auto lg:rounded-lg"
          >
            Research Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
