import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";

export default function PartnerCta() {
  return (
    <div className="relative mx-auto mt-10 overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[rgba(238,251,243,0.32)] shadow-[0px_20px_60px_rgba(15,23,42,0.08)] lg:w-[min(1277px,88.7vw)]">
      <div aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-[106px] w-[160px] lg:-top-6 lg:bottom-auto lg:h-[217px] lg:w-[326px]">
        <Image src="/images/team-cta-leaves.png" alt="" fill sizes="326px" className="object-cover" />
      </div>
      <div className="relative flex flex-col items-start gap-5 p-5 sm:p-8 lg:min-h-[172px] lg:flex-row lg:items-center lg:justify-between lg:gap-[clamp(32px,8.3vw,120px)] lg:px-[35px] lg:py-0">
        <div className="flex flex-col items-start gap-5 lg:flex-row lg:items-center">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white bg-[color:var(--emerald)] text-white shadow-[inset_0px_2px_7px_rgba(15,23,42,0.06)] lg:h-20 lg:w-20">
            <Users size={36} strokeWidth={1.6} />
          </span>
          <div className="max-w-[716px]">
            <h3 className="text-lg font-semibold leading-[21px] tracking-[-0.01em] lg:text-2xl lg:leading-normal text-[#16233B] lg:text-2xl">
              Diverse Minds. Shared Purpose. Lasting Impact.
            </h3>
            <p className="mt-3 max-w-[592px] text-sm leading-5 lg:leading-7 text-[#64748B]">
              Together, we generate evidence that transforms communities,
              influences policy, and builds a stronger future for Africa.
            </p>
          </div>
        </div>
        <Link
          href="/partner-with-us"
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg border border-[color:var(--emerald)] bg-[color:var(--emerald)] px-3 text-sm font-semibold text-white transition-colors hover:brightness-90 lg:w-[182px]"
        >
          Become a Partner
          <ArrowRight size={19} />
        </Link>
      </div>
    </div>
  );
}
