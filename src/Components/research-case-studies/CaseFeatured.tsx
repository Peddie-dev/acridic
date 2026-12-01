import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, MapPin, Users } from "lucide-react";

// TODO: replace with the real featured case study
const F = {
  sector: "Agriculture & Food Systems",
  title: "Transforming Smallholder Agriculture Through Digital Innovation",
  description:
    "Discover how collaborative research and digital tools empowered farming communities, improved productivity, strengthened market access, and increased resilience across rural Kenya.",
  location: "Kenya",
  reached: "50,000+",
  photo: "/images/case-studies/featured.png",
  href: "#",
};

export default function CaseFeatured() {
  const meta = [
    { icon: MapPin, value: F.location, label: "Location" },
    { icon: Users, value: F.reached, label: "Farmers reached" },
    { icon: FileText, value: "Agriculture & Food Systems", label: "Sector" },
  ];
  return (
    <section className="relative z-10 px-5 sm:px-6 lg:-mt-14 lg:px-0">
      <div className="mx-auto flex flex-col items-center gap-8 rounded-[28px] bg-[#F8FAFC] py-8 lg:w-[min(1280px,88.9vw)] lg:flex-row lg:gap-[clamp(32px,5vw,64px)] lg:rounded-b-none lg:rounded-t-[32px] lg:px-[clamp(24px,4.4vw,56px)] lg:py-14">
        <div className="relative aspect-[419/419] w-full max-w-[419px] shrink-0 overflow-hidden rounded-3xl shadow-[0px_28px_64px_rgba(12,25,48,0.14)] lg:w-[clamp(300px,32.7vw,419px)] lg:max-w-none">
          <Image src={F.photo} alt={F.title} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
          <span className="absolute left-4 top-4 rounded-full bg-[color:var(--emerald)] px-4 py-1.5 text-xs font-medium text-white">
            Featured Case Study
          </span>
        </div>

        <div className="w-full flex-1">
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.04em] text-[color:var(--emerald)]">
            <span className="h-1 w-1 rounded-full bg-[color:var(--heading)]" />
            {F.sector}
          </span>
          <h2 className="mt-5 max-w-[460px] text-[26px] font-semibold leading-[1.2] text-[#16233B] lg:text-[clamp(24px,2.1vw,28px)]">
            {F.title}
          </h2>
          <span className="mt-4 block h-[3px] w-[50px] rounded-full bg-[color:var(--emerald)]" />
          <p className="mt-5 max-w-[470px] text-base leading-7 text-[color:var(--body)]">{F.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5">
            {meta.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-start gap-2">
                <Icon size={22} strokeWidth={1.6} className="mt-0.5 text-[color:var(--emerald)]" />
                <div className="max-w-[130px]">
                  <p className="text-sm font-semibold leading-5 text-[#16233B]">{value}</p>
                  <p className="text-xs text-[#94A3B8]">{label}</p>
                </div>
              </div>
            ))}
            <Link href={F.href} className="inline-flex h-11 items-center gap-3 rounded-lg bg-[color:var(--emerald)] px-5 text-sm font-medium text-white transition-colors hover:brightness-90">
              Read Case Study
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
