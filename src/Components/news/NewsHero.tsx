import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function NewsHero() {
  return (
    <section className="relative isolate overflow-hidden lg:-mt-[128px] lg:min-h-[clamp(540px,47vw,677px)] lg:rounded-b-[32px]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-white">
        <Image src="/images/case-studies-hero.png" alt="" fill priority sizes="100vw" className="object-cover object-[70%_center] lg:object-right" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/90 to-white/20 lg:bg-gradient-to-r lg:from-white lg:via-white/80 lg:to-transparent lg:[background-size:55%_100%] lg:bg-no-repeat" />
      </div>
      <div className="mx-auto px-5 pb-14 pt-12 sm:px-6 lg:w-[min(1280px,88.9vw)] lg:px-0 lg:pb-28 lg:pt-[clamp(112px,10.55vw,152px)]">
        <nav aria-label="Breadcrumb" className="hidden items-center gap-2 text-sm font-semibold text-[#64748B] lg:flex">
          <Link href="/" className="hover:text-[color:var(--emerald)]">Home</Link>
          <ChevronRight size={18} />
          <span className="text-[color:var(--emerald)]">News &amp; Events</span>
        </nav>
        <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[color:var(--emerald)] lg:mt-12 lg:text-sm">
          <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
          News &amp; Events
        </span>
        <h1 className="mt-3 max-w-[700px] text-[clamp(30px,8vw,34px)] font-bold leading-[1.22] tracking-[-0.02em] text-[#16233B] lg:mt-6 lg:text-[clamp(38px,3.34vw,48px)] lg:leading-[1.1]">
          Stories, Updates and <span className="text-[color:var(--emerald)]">Events</span> from ACRIDC-Africa
        </h1>
        <p className="mt-4 max-w-[560px] text-base leading-6 text-[color:var(--body)] lg:mt-6 lg:text-lg lg:leading-[1.75]">
          Follow our latest reports, partnerships and convenings as we turn
          evidence into impact across Africa.
        </p>
      </div>
    </section>
  );
}
