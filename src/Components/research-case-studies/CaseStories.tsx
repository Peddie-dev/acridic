import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

interface Story { title: string; description: string; location: string; tag: string; photo: string; href: string }

// TODO: replace with the real success stories
const STORIES: Story[] = [
  { title: "Climate-Smart Farming in Kenya", description: "Supporting farmers with climate-resilient agricultural practices and improved productivity.", location: "Ghana", tag: "Inclusive Growth", photo: "/images/case-studies/climate.png", href: "#" },
  { title: "Strengthening Community Health in Uganda", description: "Expanding access to quality healthcare through evidence-based interventions.", location: "Ghana", tag: "Inclusive Growth", photo: "/images/case-studies/health.png", href: "#" },
  { title: "Empowering Women Entrepreneurs", description: "Creating opportunities for inclusive economic growth and financial resilience.", location: "Ghana", tag: "Inclusive Growth", photo: "/images/case-studies/women.png", href: "#" },
  { title: "Improving Education Outcomes", description: "Enhancing learning through innovative education research and policy.", location: "Ghana", tag: "Inclusive Growth", photo: "/images/case-studies/education.png", href: "#" },
  { title: "Sustainable Water Management", description: "Strengthening community resilience through better water resource management.", location: "Ghana", tag: "Inclusive Growth", photo: "/images/case-studies/water.png", href: "#" },
  { title: "Evidence for Better Governance", description: "Helping institutions improve transparency, accountability, and public service delivery.", location: "Ghana", tag: "Inclusive Growth", photo: "/images/case-studies/governance.png", href: "#" },
];

export default function CaseStories() {
  return (
    <section id="stories" className="relative isolate overflow-hidden px-5 pb-14 pt-10 sm:px-6 lg:px-0 lg:pb-16 lg:pt-12">
      <div aria-hidden className="pointer-events-none absolute left-[9%] top-10 -z-10 hidden h-[160px] w-[130px] opacity-60 xl:block">
        <Image src="/images/africa-contour.png" alt="" fill sizes="130px" className="object-contain" />
      </div>
      <div aria-hidden className="pointer-events-none absolute right-[9%] top-8 -z-10 hidden h-[160px] w-[130px] opacity-60 xl:block">
        <Image src="/images/dotted-africa.png" alt="" fill sizes="130px" className="object-contain" />
      </div>

      <div className="mx-auto lg:w-[min(1280px,88.9vw)]">
        <div className="mx-auto flex max-w-[560px] flex-col items-center text-center">
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.04em] text-[color:var(--emerald)]">
            <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
            Success Stories
          </span>
          <h2 className="mt-4 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#16233B] lg:text-[clamp(34px,3vw,42px)]">
            Featured Success Stories
          </h2>
          <span className="mt-4 block h-[3px] w-[50px] rounded-full bg-[color:var(--emerald)]" />
          <p className="mt-5 text-base leading-7 text-[color:var(--body)]">
            Explore real-world examples of research translated into measurable
            impact across communities and institutions.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STORIES.map((s) => (
            <li key={s.title} className="rounded-3xl bg-white p-3 shadow-[0px_10px_40px_rgba(15,23,42,0.05)]">
              <Link href={s.href} className="group flex h-full flex-col">
                <div className="relative aspect-[285/172] w-full overflow-hidden rounded-2xl bg-slate-200">
                  <Image src={s.photo} alt={s.title} fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wide text-[color:var(--emerald)]">
                    {s.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
                  <h3 className="max-w-[220px] text-base font-semibold leading-6 text-[#16233B]">{s.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#64748B]">{s.description}</p>
                  <div className="mt-auto flex items-center justify-between pt-6 text-xs font-medium text-[color:var(--emerald)]">
                    <span className="flex items-center gap-2"><MapPin size={14} />{s.location}</span>
                    <span className="flex items-center gap-2">Read Story <ArrowRight size={14} /></span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/research/case-studies/all" className="mx-auto mt-10 flex w-fit items-center gap-2 text-sm font-medium text-[color:var(--emerald)] hover:underline">
          View All Case Studies
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
