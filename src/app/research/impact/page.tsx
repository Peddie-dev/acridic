import type { Metadata } from "next";
import ImpactHero from "@/Components/research-impact/ImpactHero";
import ReachSection from "@/Components/research-impact/ReachSection";
import ApproachSection from "@/Components/research-impact/ApproachSection";
import StoriesCarousel from "@/Components/research-impact/StoriesCarousel";
import PartnersSection from "@/Components/research-impact/PartnersSection";
import Footer from "@/Components/Footer";
import Navbar from "@/Components/Navbar";

export const metadata: Metadata = {
  title: "Research Impact | ACRIDC-Africa",
  description:
    "Our research informs policies, strengthens institutions, and improves lives across Africa.",
};

export default function ResearchImpactPage() {
  return (
    <>
      <Navbar />
      <main className="relative z-0 overflow-x-clip bg-[#F8FAFC]">
        <ImpactHero />
        <ReachSection />
        <ApproachSection />
        <StoriesCarousel />
        <PartnersSection />
        <Footer />
      </main>
    </>
  );
}
