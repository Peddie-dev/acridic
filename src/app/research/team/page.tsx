import type { Metadata } from "next";
import TeamHero from "@/Components/research-team/TeamHero";
import TeamGrid from "@/Components/research-team/TeamGrid";
import PartnerCta from "@/Components/research-team/PartnerCta";
import Footer from "@/Components/Footer";
import Navbar from "@/Components/Navbar";

export const metadata: Metadata = {
  title: "Research Team | ACRIDC-Africa",
  description:
    "Our multidisciplinary team of researchers, analysts, and development practitioners generate trusted evidence that informs policy and improves lives across Africa.",
};

export default function ResearchTeamPage() {
  return (
    <>
      <Navbar />
      <main className="relative z-0 overflow-x-clip bg-[#F8FAFC]">
        <TeamHero />
        <section className="relative isolate overflow-hidden px-5 pb-24 pt-24 sm:px-6 lg:px-0 lg:pb-20 lg:pt-20">
          <TeamGrid />
          <PartnerCta />
        </section>
        <Footer />
      </main>
    </>
  );
}
