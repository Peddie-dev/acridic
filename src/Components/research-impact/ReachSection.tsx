import Image from "next/image";
import { Globe } from "lucide-react";

const LEGEND = [
  { label: "Active Projects", dot: "bg-[color:var(--emerald)]" },
  { label: "Past Projects", dot: "bg-emerald-300" },
  {
    label: "Partner Presence",
    dot: "border-2 border-[color:var(--emerald)] bg-transparent",
  },
];

export default function ReachSection() {
  return (
    <section className="px-5 py-12 sm:px-6 lg:py-16">
      <div className="relative mx-auto flex flex-col lg:block lg:min-h-[clamp(520px,48.6vw,700px)] lg:w-[min(1247px,86.6vw)]">
        {/* Copy */}
        <div className="relative z-10 order-1 mx-auto max-w-[400px] text-center lg:mx-0 lg:text-left">
          <span className="text-xs font-medium uppercase tracking-[0.08em] text-[color:var(--emerald)] lg:text-sm">
            Our Research Reach
          </span>
          <h2 className="mt-3 text-[28px] font-bold leading-[1.18] tracking-tight text-[color:var(--heading)] sm:text-[2.6rem] lg:text-[clamp(36px,3.33vw,48px)]">
            Our Reach Across
            <br />
            <span className="text-[color:var(--emerald)]">Africa.</span>
          </h2>
          <span className="mt-5 hidden h-0.5 w-14 lg:block bg-[color:var(--emerald)]" />
          <p className="mt-6 text-base leading-6 lg:text-[15px] lg:leading-[1.75] text-[color:var(--body)]">
            From local communities to regional institutions, our research is
            creating measurable impact across the continent through
            collaboration, evidence, and innovation.
          </p>
        </div>

        {/* Map (pins, routes and highlighted countries are in the image) */}
        <div className="relative order-4 mt-8 aspect-[560/540] w-full lg:absolute lg:right-0 lg:top-6 lg:mt-0 lg:w-[62%]">
          <Image
            src="/images/our-reach-africa-map.png"
            alt="Map of Africa showing active projects, past projects and partner presence"
            fill
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-contain"
          />
        </div>

        {/* Legend */}
        <ul className="order-2 mt-8 grid grid-cols-2 gap-x-2 gap-y-2 px-1 lg:absolute lg:right-0 lg:top-12 lg:mt-0 lg:flex lg:flex-col lg:gap-3 lg:px-0">
          {LEGEND.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-3 text-sm text-[color:var(--body)] lg:text-[15px]"
            >
              <span className={`h-4 w-4 rounded-full ${item.dot}`} />
              {item.label}
            </li>
          ))}
        </ul>

        {/* Floating callout */}
        <div className="relative z-10 order-3 mt-6 flex w-full items-center gap-4 rounded-3xl bg-white p-5 lg:max-w-[380px] lg:gap-5 shadow-xl shadow-slate-900/10 ring-1 ring-slate-100 lg:absolute lg:bottom-16 lg:left-[19%] lg:mt-0 lg:w-[380px]">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[color:var(--emerald)]">
            <Globe size={26} strokeWidth={1.6} />
          </span>
          <p className="text-lg font-medium leading-snug text-[color:var(--heading)]">
            From local communities to national systems, our impact reaches
            where it{" "}
            <span className="text-[color:var(--emerald)]">matters most.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
