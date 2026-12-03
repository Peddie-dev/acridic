import Link from "next/link";
import { ArrowRight, Sun } from "lucide-react";

export default function NewsBanner() {
  return (
    <section className="px-5 pb-20 sm:px-6 lg:px-0 lg:pb-28">
      <div className="mx-auto flex flex-col gap-8 rounded-3xl bg-gradient-to-br from-[#0F5A2C] via-[#0A4521] to-[#04290F] p-6 shadow-[0px_28px_64px_rgba(12,25,48,0.18)] sm:p-8 lg:w-[min(1280px,88.9vw)] lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-10">
        <div className="flex items-start gap-5 lg:max-w-[620px]">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[color:var(--emerald)] text-white">
            <Sun size={26} strokeWidth={1.6} />
          </span>
          <div>
            <h2 className="text-xl font-medium text-white lg:text-2xl">Stay Connected with ACRIDC-Africa</h2>
            <p className="mt-3 text-sm leading-6 text-white/85">
              Get the latest news, reports and event invitations from our research community.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/contact" className="inline-flex h-12 items-center gap-3 rounded-lg border border-white/70 px-5 text-sm font-medium text-white hover:bg-white/10">
            Contact Us <ArrowRight size={16} />
          </Link>
          <Link href="/partner-with-us" className="inline-flex h-12 items-center gap-3 rounded-lg bg-white px-5 text-sm font-medium text-[color:var(--emerald)] hover:bg-emerald-50">
            Become a Partner <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
