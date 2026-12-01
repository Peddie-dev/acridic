import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, File, FileText, Layers } from "lucide-react";

// TODO: replace with the real featured resource
const F = {
  tag: "Toolkit",
  title: "Africa Development Data Toolkit",
  description:
    "A comprehensive collection of datasets, templates, and research tools designed to support evidence-based planning, policy development, and program implementation.",
  photo: "/images/resource-library/featured.png",
  href: "#",
};

export default function ResFeatured() {
  const formats = [
    { icon: FileText, label: "PDF" },
    { icon: File, label: "XLSX" },
    { icon: Layers, label: "Dataset" },
  ];
  return (
    <section className="relative z-10 px-5 sm:px-6 lg:-mt-14 lg:px-0">
      <div className="mx-auto flex flex-col items-center gap-8 rounded-[28px] bg-[#F8FAFC] py-8 lg:w-[min(1280px,88.9vw)] lg:flex-row lg:gap-[clamp(32px,4.5vw,56px)] lg:rounded-b-none lg:rounded-t-[32px] lg:px-[clamp(24px,4.7vw,60px)] lg:py-14">
        <div className="relative aspect-[420/300] w-full max-w-[420px] shrink-0 overflow-hidden rounded-3xl shadow-[0px_28px_64px_rgba(12,25,48,0.14)] lg:w-[clamp(300px,32.8vw,420px)] lg:max-w-none">
          <Image src={F.photo} alt={F.title} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
          <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-[color:var(--emerald)] text-white">
            <Download size={20} />
          </span>
        </div>

        <div className="w-full flex-1">
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[color:var(--emerald)]">
            <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
            {F.tag}
          </span>
          <h2 className="mt-5 text-[26px] font-semibold leading-[1.2] text-[#16233B] lg:text-[clamp(24px,2.1vw,28px)]">{F.title}</h2>
          <span className="mt-4 block h-[3px] w-[50px] rounded-full bg-[color:var(--emerald)]" />
          <p className="mt-5 max-w-[470px] text-base leading-7 text-[color:var(--body)]">{F.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            {formats.map(({ icon: Icon, label }) => (
              <span key={label} className="flex items-center gap-2 text-xs text-[#94A3B8]">
                <Icon size={22} strokeWidth={1.6} className="text-[color:var(--emerald)]" />
                {label}
              </span>
            ))}
            <Link href={F.href} className="inline-flex h-12 items-center gap-3 rounded-lg bg-[color:var(--emerald)] px-6 text-sm font-medium text-white transition-colors hover:brightness-90 lg:ml-auto">
              Download Resource
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
