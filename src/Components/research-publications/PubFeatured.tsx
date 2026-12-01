import Image from "next/image";
import Link from "next/link";
import { Calendar, Download, FileText } from "lucide-react";

// TODO: replace with the real featured publication
const FEATURED = {
  title: "State of Research & Innovation in Africa 2025",
  description:
    "A flagship publication exploring emerging research trends, innovation ecosystems, policy priorities across Africa.",
  type: "Research Report",
  category: "Agriculture & Food Systems",
  date: "May 2025",
  coverTitle: "The Future of Food Systems in Africa",
  coverSubtitle: "Exploring innovative solutions for resilient agriculture",
  pdf: "/downloads/state-of-research-2025.pdf",
};

export default function PubFeatured() {
  return (
    <section className="px-5 py-12 sm:px-6 lg:px-0 lg:py-20">
      <div className="relative mx-auto flex flex-col items-center gap-8 overflow-hidden rounded-[28px] border border-[#E2E8F0] bg-gradient-to-br from-white via-[#F6FBF8] to-white p-5 sm:p-8 lg:w-[min(1280px,88.9vw)] lg:flex-row lg:gap-[clamp(32px,4.2vw,60px)] lg:p-[30px] lg:pr-[clamp(32px,6vw,90px)]">
        <div
          aria-hidden
          className="pointer-events-none absolute right-[8%] top-1/2 hidden h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(22,163,74,0.08),transparent_65%)] lg:block"
        />

        {/* Cover — built in code so the text stays editable */}
        <div className="relative aspect-[4/5] w-full max-w-[340px] shrink-0 overflow-hidden rounded-3xl bg-[#04290F] [container-type:inline-size] lg:w-[clamp(280px,29vw,405px)] lg:max-w-none">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 55% 52%, #0F5A2C 0%, #0A4521 40%, #04290F 100%)",
            }}
          />
          <div aria-hidden className="absolute -right-[6cqw] top-[34cqw] h-[78cqw] w-[66cqw] opacity-70 [filter:brightness(1.6)_saturate(0.8)]">
            <Image src="/images/dotted-africa.png" alt="" fill sizes="300px" className="object-contain" />
          </div>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[40cqw] opacity-[0.12] [filter:invert(1)]">
            <Image src="/images/africa-contour.png" alt="" fill sizes="300px" className="object-cover object-bottom" />
          </div>

          <div className="absolute left-[7cqw] top-[8cqw] flex items-center gap-[2cqw] text-white">
            <span className="relative block h-[8cqw] w-[7cqw] [filter:brightness(2.2)]">
              <Image src="/images/dotted-africa.png" alt="" fill sizes="30px" className="object-contain" />
            </span>
            <span className="leading-none">
              <span className="block text-[5.2cqw] font-semibold tracking-wide">ACRIDC</span>
              <span className="mt-[0.6cqw] block text-[1.9cqw] text-white/80">Research. Insight. Impact.</span>
            </span>
          </div>

          <div className="absolute inset-x-[7cqw] top-[27cqw] text-white">
            <p className="text-[6.4cqw] font-medium leading-[1.3]">{FEATURED.coverTitle}</p>
            <p className="mt-[5cqw] max-w-[70cqw] text-[3.8cqw] leading-[1.75] text-white/90">
              {FEATURED.coverSubtitle}
            </p>
          </div>

          <p className="absolute bottom-[8cqw] left-[7cqw] text-[3.6cqw] text-white">{FEATURED.date}</p>
        </div>

        <div className="relative w-full flex-1">
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[color:var(--emerald)] lg:text-sm">
            <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
            Featured Publication
          </span>
          <h2 className="mt-5 max-w-[520px] text-[28px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#16233B] lg:text-[clamp(30px,2.7vw,38px)]">
            {FEATURED.title}
          </h2>
          <p className="mt-4 max-w-[520px] text-base leading-7 text-[color:var(--body)] lg:text-lg">
            {FEATURED.description}
          </p>
          <ul className="mt-6 flex max-w-[520px] flex-wrap items-center gap-x-3 gap-y-2 border-y border-[#E2E8F0] py-3 text-sm text-[#64748B]">
            <li className="flex items-center gap-2">
              <FileText size={18} className="text-[color:var(--emerald)]" />
              {FEATURED.type}
            </li>
            <li aria-hidden>•</li>
            <li className="flex items-center gap-2">
              <FileText size={18} className="text-[color:var(--emerald)]" />
              {FEATURED.category}
            </li>
            <li aria-hidden>•</li>
            <li className="flex items-center gap-2">
              <Calendar size={18} className="text-[color:var(--emerald)]" />
              {FEATURED.date}
            </li>
          </ul>
        </div>

        <Link
          href={FEATURED.pdf}
          className="group relative flex shrink-0 flex-col items-center gap-3 lg:ml-auto"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-[color:var(--emerald)] shadow-[0px_10px_30px_rgba(15,23,42,0.08)] transition-transform group-hover:-translate-y-0.5">
            <Download size={28} strokeWidth={1.6} />
          </span>
          <span className="text-sm font-medium text-[color:var(--emerald)]">Download PDF</span>
        </Link>
      </div>
    </section>
  );
}
