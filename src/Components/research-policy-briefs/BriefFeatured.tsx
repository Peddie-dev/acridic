import Image from "next/image";
import Link from "next/link";
import { Calendar, Download, FileText } from "lucide-react";

// TODO: replace with the real featured policy brief
const FEATURED = {
  title: "Strengthening Food Security Through Climate-Smart Agriculture",
  description:
    "This policy brief presents practical recommendations to improve agricultural resilience, strengthen food security, and support sustainable livelihoods in the face of climate change.",
  category: "Agriculture",
  date: "August 2026",
  type: "Policy Brief",
  photo: "/images/policy-briefs/featured.png",
  pdf: "#",
};

export default function BriefFeatured() {
  return (
    <section className="relative z-10 px-5 sm:px-6 lg:-mt-20 lg:px-0">
      <div className="relative mx-auto flex flex-col items-center gap-8 overflow-hidden rounded-[28px] border border-[#E2E8F0] bg-[#F4FAF6] p-5 shadow-[0px_20px_60px_rgba(15,23,42,0.05)] sm:p-8 lg:w-[min(1280px,88.9vw)] lg:flex-row lg:gap-[clamp(32px,4.2vw,56px)] lg:p-[30px] lg:pr-[clamp(32px,6vw,90px)]">
        <div className="relative aspect-[4/5] w-full max-w-[340px] shrink-0 overflow-hidden rounded-3xl bg-slate-200 lg:w-[clamp(280px,29vw,405px)] lg:max-w-none">
          <Image
            src={FEATURED.photo}
            alt={FEATURED.title}
            fill
            sizes="(min-width: 1024px) 30vw, 340px"
            className="object-cover"
          />
        </div>

        <div className="w-full flex-1">
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[color:var(--emerald)] lg:text-sm">
            <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
            Featured Policy Brief
          </span>
          <h2 className="mt-5 max-w-[470px] text-[28px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#16233B] lg:text-[clamp(28px,2.6vw,36px)]">
            {FEATURED.title}
          </h2>
          <p className="mt-4 max-w-[500px] text-base leading-7 text-[color:var(--body)]">
            {FEATURED.description}
          </p>
          <ul className="mt-6 flex max-w-[500px] flex-wrap items-center gap-x-3 gap-y-2 border-y border-[#E2E8F0] py-3 text-sm text-[#64748B]">
            <li className="flex items-center gap-2">
              <FileText size={18} className="text-[color:var(--emerald)]" />
              {FEATURED.category}
            </li>
            <li aria-hidden>•</li>
            <li className="flex items-center gap-2">
              <Calendar size={18} className="text-[color:var(--emerald)]" />
              {FEATURED.date}
            </li>
            <li aria-hidden>•</li>
            <li className="flex items-center gap-2">
              <FileText size={18} className="text-[color:var(--emerald)]" />
              {FEATURED.type}
            </li>
          </ul>
        </div>

        <Link href={FEATURED.pdf} className="group flex shrink-0 flex-col items-center gap-3 lg:ml-auto">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-[color:var(--emerald)] shadow-[0px_10px_30px_rgba(15,23,42,0.08)] transition-transform group-hover:-translate-y-0.5">
            <Download size={28} strokeWidth={1.6} />
          </span>
          <span className="text-sm font-medium text-[color:var(--emerald)]">Download PDF</span>
        </Link>
      </div>
    </section>
  );
}
