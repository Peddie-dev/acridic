"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Receipt } from "lucide-react";

type Kind = "NEWS" | "EVENT";
interface Item { kind: Kind; image: string; meta: string; title: string; body: string }

// Placeholder content: replace when real news is available.
const ITEMS: Item[] = [
  { kind: "NEWS", image: "/images/project-climate.png", meta: "May 22, 2025  •  3 min read", title: "ACRIDC Releases New Report on Renewable Energy Transition", body: "A new report highlighting practical pathways for accelerating clean energy adoption." },
  { kind: "EVENT", image: "/images/project-education.png", meta: "June 10–12, 2025", title: "ACRIDC Annual Research Dialogue 2025", body: "Bringing together researchers, policymakers, and partners to exchange knowledge and advance evidence-based development." },
  { kind: "NEWS", image: "/images/project-agriculture.png", meta: "May 15, 2025  •  4 min read", title: "Partnership Advances Climate-Smart Agriculture", body: "Collaborative initiatives supporting resilient farming practices, food security, and climate adaptation across East Africa." },
  { kind: "NEWS", image: "/images/story-governance.png", meta: "April 30, 2025  •  5 min read", title: "New Policy Brief Calls for Stronger Public Accountability", body: "Evidence-based recommendations to improve transparency and public service delivery." },
  { kind: "EVENT", image: "/images/story-education.png", meta: "July 3, 2025", title: "Education Research Roundtable", body: "A working session on using learning data to improve outcomes in schools across the region." },
  { kind: "NEWS", image: "/images/story-agriculture.png", meta: "April 12, 2025  •  3 min read", title: "Digital Tools Boost Smallholder Productivity in Kenya", body: "Early results from a research partnership supporting farming communities in rural Kenya." },
];

const TABS = ["All", "News", "Events"] as const;
const KIND_OF = { All: "", News: "NEWS", Events: "EVENT" } as const;

export default function NewsList() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const items = ITEMS.filter((i) => tab === "All" || i.kind === KIND_OF[tab]);

  return (
    <section className="px-5 py-14 sm:px-6 lg:px-0 lg:py-20">
      <div className="mx-auto lg:w-[min(1280px,88.9vw)]">
        <div role="tablist" className="flex gap-3">
          {TABS.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`h-10 rounded-full px-5 text-sm font-medium transition-colors ${tab === t ? "bg-[color:var(--emerald)] text-white" : "border border-[#E2E8F0] bg-white text-[#64748B] hover:text-[color:var(--emerald)]"}`}
            >
              {t}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <li key={s.title}>
              <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#EEF2F7] bg-white shadow-[0px_28px_64px_rgba(12,25,48,0.08)]">
                <div className="relative h-[220px] w-full bg-slate-200">
                  <Image src={s.image} alt="" fill sizes="(min-width:1024px) 410px, 100vw" className="object-cover" />
                  <span className={`absolute left-5 top-5 inline-flex h-9 items-center gap-2 rounded-lg px-2.5 text-xs font-semibold text-white ${s.kind === "EVENT" ? "bg-[#2563EB]" : "bg-[#16A34A]"}`}>
                    {s.kind === "EVENT" ? <Calendar size={18} /> : <Receipt size={18} />}
                    {s.kind}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-2 text-sm font-medium text-[#64748B]"><Calendar size={16} />{s.meta}</p>
                  <h3 className="mt-3 text-xl font-semibold leading-[1.3] text-[#16233B]">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-[#5B6B82]">{s.body}</p>
                  <Link href="#" className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#16A34A]">
                    Read More <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
