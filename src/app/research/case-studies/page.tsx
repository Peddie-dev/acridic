import type { Metadata } from "next";
import CaseHero from "@/Components/research-case-studies/CaseHero";
import CaseFeatured from "@/Components/research-case-studies/CaseFeatured";
import CaseStories from "@/Components/research-case-studies/CaseStories";
import CaseAreas from "@/Components/research-case-studies/CaseAreas";
import Footer from "@/Components/Footer";
import Navbar from "@/Components/Navbar";

export const metadata: Metadata = {
  title: "Case Studies | ACRIDC-Africa",
  description:
    "Explore how evidence-based research is improving lives, shaping policy, and creating lasting impact through practical solutions across Africa.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <main className="relative z-0 overflow-x-clip bg-[#F8FAFC]">
        <CaseHero />
        <CaseFeatured />
        <CaseStories />
        <CaseAreas />
        <Footer />
      </main>
    </>
  );
}
