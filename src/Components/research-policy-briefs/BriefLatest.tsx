"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

interface Brief {
  tag: string;
  title: string;
  description: string;
  date: string;
  photo: string;
  pdf: string;
}

// TODO: replace with the real policy briefs
const BRIEFS: Brief[] = [
  { tag: "Climate & Environment", title: "Climate Resilience Policies", description: "Supporting climate adaptation through practical policy solutions.", date: "June 2024", photo: "/images/policy-briefs/climate.png", pdf: "#" },
  { tag: "Health", title: "Improving Public Health Systems", description: "Evidence for stronger, more resilient healthcare systems.", date: "June 2024", photo: "/images/policy-briefs/health.png", pdf: "#" },
  { tag: "Education", title: "Advancing Quality Education", description: "Improving learning outcomes through policy innovation.", date: "June 2024", photo: "/images/policy-briefs/education.png", pdf: "#" },
  { tag: "Digital & Innovation", title: "Digital Innovation for Development", description: "Accelerating inclusive growth through digital transformation.", date: "June 2024", photo: "/images/policy-briefs/digital.png", pdf: "#" },
  { tag: "Governance", title: "Good Governance & Accountability", description: "Promoting transparency and effective institutions.", date: "June 2024", photo: "/images/policy-briefs/governance.png", pdf: "#" },
];

export default function BriefLatest() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setActive(max > 0 ? Math.round((el.scrollLeft / max) * (BRIEFS.length - 1)) : 0);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  function goTo(i: number) {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: (max * i) / (BRIEFS.length - 1), behavior: "smooth" });
  }

  return (
    <section id="latest" className="relative isolate overflow-hidden px-5 py-14 sm:px-6 lg:px-0 lg:py-20">
      <div aria-hidden className="pointer-events-none absolute left-[5.5%] top-14 -z-10 hidden h-[330px] w-[250px] opacity-70 xl:block">
        <Image src="/images/africa-contour.png" alt="" fill sizes="250px" className="object-contain" />
      </div>
      <div aria-hidden className="pointer-events-none absolute right-[8%] top-12 -z-10 hidden h-[300px] w-[230px] opacity-60 xl:block">
        <Image src="/images/dotted-africa.png" alt="" fill sizes="230px" className="object-contain" />
      </div>

      <div className="mx-auto lg:w-[min(1280px,88.9vw)]">
        <div className="mx-auto flex max-w-[620px] flex-col items-center text-center">
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[color:var(--emerald)] lg:text-sm">
            <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
            Latest Policy Briefs
          </span>
          <h2 className="mt-4 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-[#16233B] lg:mt-6 lg:text-[clamp(38px,3.34vw,48px)] lg:leading-[1.1]">
            Latest Policy Briefs
          </h2>
          <span className="mt-5 block h-[3px] w-[60px] rounded-full bg-[color:var(--emerald)]" />
          <p className="mt-5 text-base leading-6 text-[color:var(--body)] lg:text-lg lg:leading-[1.75] lg:tracking-[-0.02em]">
            Explore our newest evidence-based policy recommendations addressing
            Africa&apos;s key development priorities.
          </p>
        </div>

        <ul
          ref={trackRef}
          onScroll={update}
          className="no-scrollbar -mx-5 mt-10 flex snap-x gap-6 overflow-x-auto px-5 pb-6 sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-12 lg:px-0"
        >
          {BRIEFS.map((b) => (
            <li
              key={b.title}
              className="w-[280px] shrink-0 snap-start rounded-3xl border border-[#E2E8F0] bg-white p-3 shadow-[0px_20px_60px_rgba(15,23,42,0.06)] lg:w-[calc((100%-72px)/4)] lg:min-w-[270px]"
            >
              <Link href={b.pdf} className="group flex h-full flex-col">
                <div className="relative aspect-[203/172] w-full overflow-hidden rounded-2xl bg-slate-200">
                  <Image src={b.photo} alt={b.title} fill sizes="300px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <div className="px-1 pb-2 pt-4">
                  <span className="inline-block rounded-full bg-[rgba(22,163,74,0.12)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-[color:var(--emerald)]">
                    {b.tag}
                  </span>
                  <h3 className="mt-3 text-lg font-bold leading-[1.3] text-[#16233B]">{b.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#64748B]">{b.description}</p>
                  <p className="mt-3 text-xs text-[#64748B]">{b.date}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[color:var(--emerald)]">
                    Download PDF
                    <Download size={15} />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-center gap-1.5">
          {BRIEFS.map((b, i) => (
            <button
              key={b.title}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to brief ${i + 1}`}
              aria-current={i === active}
              className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-[color:var(--emerald)]" : "w-3 bg-slate-200 hover:bg-slate-300"}`}
            />
          ))}
        </div>

        <Link
          href="/research/publications"
          className="mx-auto mt-6 flex w-fit items-center gap-2 text-sm font-medium text-[color:var(--emerald)] hover:underline"
        >
          View all Publications
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
