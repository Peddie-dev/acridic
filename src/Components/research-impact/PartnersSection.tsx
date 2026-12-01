import Image from "next/image";
import { ImageIcon } from "lucide-react";

interface PartnerLogo {
  name: string;
  src?: string; // add a real logo path to replace the placeholder
}

// TODO: replace with the real partner logos, e.g. { name: "UNDP", src: "/images/partners/undp.png" }
const PARTNER_LOGOS: PartnerLogo[] = [
  { name: "Partner 1" },
  { name: "Partner 2" },
  { name: "Partner 3" },
  { name: "Partner 4" },
  { name: "Partner 5" },
  { name: "Partner 6" },
];

export default function PartnersSection() {
  return (
    <section className="relative overflow-hidden px-5 py-12 sm:px-6 lg:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-4 top-28 hidden h-[80px] w-[70px] opacity-40 lg:block"
      >
        <Image
          src="/images/dotted-africa.png"
          alt=""
          fill
          sizes="70px"
          className="object-contain"
        />
      </div>

      <div className="relative mx-auto grid grid-cols-1 items-center gap-10 lg:w-[min(1247px,86.6vw)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
        <div>
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] lg:text-sm text-[color:var(--emerald)]">
            <span>•</span>
            Our Partners in Impact
          </span>
          <h2 className="mt-4 text-[28px] font-bold leading-[1.18] tracking-tight text-[color:var(--heading)] sm:text-[2.6rem]">
            Collaborating for Greater{" "}
            <br className="hidden lg:block" />
            Impact Across Africa
          </h2>
          <span className="mt-5 block h-0.5 w-14 bg-[color:var(--emerald)]" />
          <p className="mt-6 max-w-[480px] text-base leading-6 lg:text-[15px] lg:leading-[1.75] text-[color:var(--body)]">
            Our impact is strengthened through partnerships with governments,
            development agencies, research institutions, universities, civil
            society, and the private sector. Together, we transform evidence
            into lasting change.
          </p>
        </div>

        <ul className="no-scrollbar -mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-6 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0">
          {PARTNER_LOGOS.map((partner) => (
            <li
              key={partner.name}
              className="relative flex h-[142px] w-[200px] shrink-0 snap-start items-center sm:h-auto sm:w-auto sm:aspect-[150/107] sm:shrink justify-center rounded-2xl bg-white shadow-xl shadow-slate-900/5 ring-1 ring-slate-100"
            >
              {partner.src ? (
                <Image
                  src={partner.src}
                  alt={partner.name}
                  fill
                  sizes="(min-width: 1024px) 15vw, 30vw"
                  className="object-contain p-6"
                />
              ) : (
                <span className="flex flex-col items-center text-slate-400">
                  <ImageIcon size={26} strokeWidth={1.5} />
                  <span className="mt-1 text-sm font-extrabold tracking-wide">
                    LOGO
                  </span>
                  <span className="text-[7px] font-medium uppercase tracking-[0.2em]">
                    Partner Logo
                  </span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
