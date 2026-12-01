import type { Metadata } from "next";
import BriefHero from "@/Components/research-policy-briefs/BriefHero";
import BriefFeatured from "@/Components/research-policy-briefs/BriefFeatured";
import BriefLatest from "@/Components/research-policy-briefs/BriefLatest";
import BriefAreas from "@/Components/research-policy-briefs/BriefAreas";
import Footer from "@/Components/Footer";
import Navbar from "@/Components/Navbar";

export const metadata: Metadata = {
  title: "Policy Briefs | ACRIDC-Africa",
  description:
    "Our policy briefs translate evidence into concise recommendations that support informed decision-making, strengthen institutions, and accelerate sustainable development across Africa.",
};

export default function PolicyBriefsPage() {
  return (
    <>
      <Navbar />
      <main className="relative z-0 overflow-x-clip bg-[#F8FAFC]">
        <BriefHero />
        <BriefFeatured />
        <BriefLatest />
        <BriefAreas />
        <Footer />
      </main>
    </>
  );
}
