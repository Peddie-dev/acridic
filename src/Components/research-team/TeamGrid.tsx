import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";

interface Member {
  name: string;
  role: string;
  tags: string[];
  photo: string;
  linkedin: string;
}

// TODO: replace the four placeholder members with the real team
const TEAM: Member[] = Array.from({ length: 4 }, () => ({
  name: "Dr. David Onyango",
  role: "Executive Director",
  tags: ["Development Economics", "Policy research", "Institutional Developement"],
  photo: "/images/team/david-onyango.png",
  linkedin: "https://www.linkedin.com",
}));

export default function TeamGrid() {
  return (
    <>
      {/* Faint Africa graphics */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[5.5%] top-[29px] -z-10 hidden h-[385px] w-[286px] opacity-70 xl:block"
      >
        <Image src="/images/africa-contour.png" alt="" fill sizes="286px" className="object-contain" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute right-[5.5%] top-[24px] -z-10 hidden h-[362px] w-[274px] opacity-60 xl:block"
      >
        <Image src="/images/dotted-africa.png" alt="" fill sizes="274px" className="object-contain" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-[5%] -z-10 hidden h-[479px] w-[478px] rounded-full bg-[radial-gradient(circle,rgba(22,163,74,0.07),transparent_70%)] lg:block"
      />

      <div className="mx-auto lg:w-[min(1272px,88.5vw)]">
        <div className="mx-auto flex max-w-[601px] flex-col items-center text-center">
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[color:var(--emerald)] lg:text-sm">
            <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
            Our People
          </span>
          <h2 className="mt-3 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-[#16233B] lg:text-[clamp(38px,3.34vw,48px)]">
            Meet <span className="text-[color:var(--emerald)]">Our Team</span>
          </h2>
          <span className="mt-[22px] hidden h-[3px] w-[60px] rounded-full bg-[color:var(--emerald)] lg:block" />
          <p className="mt-4 max-w-[600px] text-base leading-6 lg:mt-[22px] lg:leading-7 text-[color:var(--body)] lg:text-[18px] lg:leading-[1.75] lg:tracking-[-0.02em]">
            Our team combines diverse expertise, regional experience, and
            collaborative thinking to develop innovative solutions for
            Africa&apos;s most pressing development challenges.
          </p>
        </div>

        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:mt-12 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <li
              key={i}
              className="relative h-[530px] w-[300px] shrink-0 snap-start overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-white shadow-[0px_20px_60px_rgba(15,23,42,0.08)] sm:w-full sm:max-w-none lg:h-[568px]"
            >
              <div className="relative h-[270px] w-full lg:h-[280px] overflow-hidden rounded-t-[20px] bg-slate-100">
                <Image
                  src={m.photo}
                  alt={m.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-col gap-3 px-6 pb-6 pt-6 lg:gap-4">
                <h3 className="text-base font-bold leading-[1.3] text-[#16233B] lg:text-xl">{m.name}</h3>
                <p className="-mt-0 text-sm font-semibold capitalize leading-[1.3] text-[color:var(--emerald)] lg:text-base">
                  {m.role}
                </p>
                <ul className="flex flex-col items-start gap-1 lg:gap-2">
                  {m.tags.map((tag) => (
                    <li
                      key={tag}
                      className="flex h-8 items-center rounded-lg bg-[rgba(22,163,74,0.12)] px-[10px] text-xs font-semibold lg:text-[13px] capitalize leading-[1.3] text-[#1E293B]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <Link
                  href={m.linkedin}
                  className="group inline-flex h-[33px] items-center gap-[9px] text-[13.3px] font-semibold text-[color:var(--emerald)]"
                >
                  <span className="flex h-[33px] w-[33px] items-center justify-center rounded-[10px] border-[1.5px] border-[color:var(--emerald)]">
                    <FaLinkedinIn size={14} />
                  </span>
                  View LinkedIn
                  <ArrowUpRight size={19} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
