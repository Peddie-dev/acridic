import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, FileText, File, PlayCircle, type LucideIcon } from "lucide-react";

const TYPES: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: FileText, title: "Publications", description: "Research reports and knowledge papers." },
  { icon: BarChart3, title: "Datasets", description: "Open data for evidence-based analysis." },
  { icon: BookOpen, title: "Toolkits", description: "Practical resources for implementation." },
  { icon: PlayCircle, title: "Guides", description: "Best practices and methodologies." },
  { icon: File, title: "Multimedia", description: "Videos, webinars, and presentations." },
];

export default function ResTypes() {
  return (
    <section id="types" className="relative isolate px-5 py-14 sm:px-6 lg:px-0 lg:py-16">
      <div aria-hidden className="pointer-events-none absolute right-[8%] top-0 -z-10 hidden h-[280px] w-[220px] opacity-60 xl:block">
        <Image src="/images/dotted-africa.png" alt="" fill sizes="220px" className="object-contain" />
      </div>
      <div className="mx-auto lg:w-[min(1280px,88.9vw)]">
        <div className="mx-auto flex max-w-[560px] flex-col items-center text-center">
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.04em] text-[color:var(--emerald)]">
            <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
            Browse Resources
          </span>
          <h2 className="mt-4 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#16233B] lg:text-[clamp(34px,3.34vw,48px)]">
            Browse by Resource Type
          </h2>
          <span className="mt-4 block h-[3px] w-[50px] rounded-full bg-[color:var(--emerald)]" />
          <p className="mt-5 text-base leading-7 text-[color:var(--body)]">
            Find the tools, guides, and knowledge products that best support
            your research, projects, and decision-making.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {TYPES.map(({ icon: Icon, title, description }) => (
            <li key={title} className="last:col-span-2 sm:last:col-span-1">
              <Link href="#latest" className="group flex h-[210px] flex-col items-center rounded-3xl border border-[#E2E8F0] bg-[#FAFCFB] px-4 pb-5 pt-7 text-center transition-shadow hover:shadow-[0px_16px_40px_rgba(15,23,42,0.08)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#DDF3E4] text-[color:var(--emerald)]">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 text-sm font-semibold text-[#16233B]">{title}</h3>
                <p className="mt-3 max-w-[140px] text-xs leading-5 text-[#64748B]">{description}</p>
                <ArrowRight size={14} className="mt-auto text-[color:var(--emerald)] transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/research/case-studies" className="mx-auto mt-10 flex w-fit items-center gap-2 text-xs font-medium text-[color:var(--emerald)] hover:underline">
          View All Case Studies
          <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
