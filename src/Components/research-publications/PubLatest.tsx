import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";

interface Pub {
  title: string;
  tag: string;
  date: string;
  cover: string;
  pdf: string;
}

// TODO: replace the placeholders with real publications
const PUBLICATIONS: Pub[] = Array.from({ length: 6 }, () => ({
  title: "Climate Adaptation Strategies for Smallholder Farmers",
  tag: "Policy Research",
  date: "June 2024",
  cover: "/images/publications/latest-cover.png",
  pdf: "#",
}));

export default function PubLatest() {
  return (
    <section id="latest" className="relative isolate overflow-hidden px-5 py-12 sm:px-6 lg:px-0 lg:py-20">
      <div aria-hidden className="pointer-events-none absolute left-[5.5%] top-14 -z-10 hidden h-[330px] w-[250px] opacity-70 xl:block">
        <Image src="/images/africa-contour.png" alt="" fill sizes="250px" className="object-contain" />
      </div>
      <div aria-hidden className="pointer-events-none absolute right-[8%] top-12 -z-10 hidden h-[300px] w-[230px] opacity-60 xl:block">
        <Image src="/images/dotted-africa.png" alt="" fill sizes="230px" className="object-contain" />
      </div>

      <div className="mx-auto lg:w-[min(1280px,88.9vw)]">
        <div className="mx-auto flex max-w-[600px] flex-col items-center text-center">
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[color:var(--emerald)] lg:text-sm">
            <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
            Latest Publications
          </span>
          <h2 className="mt-4 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-[#16233B] lg:mt-6 lg:text-[clamp(38px,3.34vw,48px)] lg:leading-[1.1]">
            Latest Research
          </h2>
          <span className="mt-5 block h-[3px] w-[60px] rounded-full bg-[color:var(--emerald)]" />
          <p className="mt-5 text-base leading-6 text-[color:var(--body)] lg:text-lg lg:leading-[1.75] lg:tracking-[-0.02em]">
            Discover our newest publications addressing Africa&apos;s most
            pressing development challenges through evidence-driven research
            and practical recommendations.
          </p>
        </div>

        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x gap-6 overflow-x-auto px-5 pb-6 sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-12 lg:px-0">
          {PUBLICATIONS.map((p, i) => (
            <li
              key={i}
              className="w-[280px] shrink-0 snap-start rounded-3xl border border-[#E2E8F0] bg-white p-4 shadow-[0px_20px_60px_rgba(15,23,42,0.06)] lg:w-[calc((100%-72px)/4)] lg:min-w-[270px]"
            >
              <Link href={p.pdf} className="group block">
                <div className="relative aspect-[280/245] w-full overflow-hidden rounded-2xl bg-slate-200">
                  <Image
                    src={p.cover}
                    alt={p.title}
                    fill
                    sizes="300px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-[color:var(--emerald)] px-4 py-1.5 text-xs font-medium text-white">
                    {p.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold leading-[1.3] text-[#16233B]">{p.title}</h3>
                <p className="mt-4 text-sm text-[#64748B]">{p.date}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[color:var(--emerald)]">
                  Download PDF
                  <Download size={16} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
