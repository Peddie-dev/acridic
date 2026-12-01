import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, ReceiptText } from "lucide-react";

// TODO: replace with the real figures (Figma repeats "15+ Experts across Africa" three times)
const STATS = [
  { value: "15+", label: "Experts across Africa" },
  { value: "15+", label: "Experts across Africa" },
  { value: "15+", label: "Experts across Africa" },
];

export default function TeamHero() {
  return (
    <section className="relative isolate overflow-hidden lg:-mt-[128px] lg:min-h-[clamp(560px,47vw,677px)] lg:rounded-b-[32px]">
      {/* Photo (right) + white fade (left) */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-white lg:block">
        <Image
          src="/images/research-team-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[75%_center] lg:object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/85 to-white/10 lg:bg-gradient-to-r lg:from-white lg:via-white/90 lg:to-transparent lg:[background-size:62%_100%] lg:bg-no-repeat" />
      </div>

      <div className="mx-auto px-5 pb-12 pt-12 sm:px-6 lg:w-[min(1280px,88.9vw)] lg:px-0 lg:pb-16 lg:pt-[clamp(112px,10.55vw,152px)]">
        <nav
          aria-label="Breadcrumb"
          className="hidden items-center gap-2 text-sm font-semibold tracking-[0.02em] text-[#64748B] lg:flex"
        >
          <Link href="/" className="hover:text-[color:var(--emerald)]">
            Home
          </Link>
          <ChevronRight size={18} />
          <Link href="/research" className="hover:text-[color:var(--emerald)]">
            Research
          </Link>
          <ChevronRight size={18} />
          <span className="text-[color:var(--emerald)]">Research Team</span>
        </nav>

        <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[color:var(--emerald)] lg:mt-[clamp(40px,5.6vw,81px)] lg:text-sm">
          <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
          Our Research Team
        </span>

        <h1 className="mt-3 max-w-[522px] text-[clamp(30px,8vw,34px)] font-bold leading-[1.22] tracking-[-0.02em] text-[#16233B] lg:mt-[clamp(14px,2vw,24px)] lg:text-[clamp(38px,3.34vw,48px)]">
          Brilliant Minds.{" "}
          <span className="text-[color:var(--emerald)]">Shared Purpose.</span>
        </h1>

        <p className="mt-5 max-w-[442px] text-base leading-6 text-[color:var(--body)] lg:mt-[clamp(28px,3.7vw,54px)] lg:text-[clamp(16px,1.25vw,18px)] lg:leading-[1.75] lg:tracking-[-0.02em]">
          <span className="lg:hidden">
            For over a decade, ACRIDC has been advancing evidence-based
            research, innovation, and partnerships that improve lives and
            strengthen communities across Africa.
          </span>
          <span className="hidden lg:inline">
            Our multidisciplinary team of researchers, analysts, and
            development practitioners is united by one mission—to generate
            trusted evidence that informs policy, and improves lives across
            Africa.
          </span>
        </p>

        {/* Mobile-only buttons + photo */}
        <div className="mt-8 flex flex-col gap-5 lg:hidden">
          <Link
            href="/research/areas"
            className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[color:var(--emerald)] text-base font-medium text-white"
          >
            Explore our Research
            <ArrowRight size={20} />
          </Link>
          <Link
            href="/contact"
            className="flex h-14 w-full items-center justify-center rounded-xl border border-[color:var(--navy)] bg-white text-base font-medium text-[color:var(--heading)]"
          >
            Contact Us
          </Link>
        </div>
        <div className="relative mt-8 h-[232px] overflow-hidden rounded-3xl lg:hidden">
          <Image
            src="/images/research-team-hero.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[78%_center]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-white/50" />
        </div>

        <ul className="no-scrollbar mt-8 hidden items-center gap-5 overflow-x-auto lg:flex lg:mt-[clamp(24px,3.5vw,52px)]">
          {STATS.map((stat, i) => (
            <li key={i} className="flex shrink-0 items-center gap-5">
              {i > 0 && <span aria-hidden className="h-20 w-px bg-slate-200" />}
              <div className="flex w-[145px] items-start gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[rgba(22,163,74,0.12)] text-[color:var(--emerald)]">
                  <ReceiptText size={24} strokeWidth={1.75} />
                </span>
                <span className="flex flex-col gap-2">
                  <span className="font-display text-[32px] font-bold leading-none text-[color:var(--emerald)]">
                    {stat.value}
                  </span>
                  <span className="text-xs font-medium text-[#64748B]">
                    {stat.label}
                  </span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
