import type { Metadata } from "next";
import PubHero from "@/Components/research-publications/PubHero";
import PubFeatured from "@/Components/research-publications/PubFeatured";
import PubLatest from "@/Components/research-publications/PubLatest";
import PubTypes from "@/Components/research-publications/PubTypes";
import Footer from "@/Components/Footer";
import Navbar from "@/Components/Navbar";

export const metadata: Metadata = {
  title: "Publications | ACRIDC-Africa",
  description:
    "Explore ACRIDC's research reports, policy briefs, technical papers, and knowledge resources designed to strengthen institutions, inform policy, and advance sustainable development across Africa.",
};

export default function PublicationsPage() {
  return (
    <>
      <Navbar />
      <main className="relative z-0 overflow-x-clip bg-[#F8FAFC]">
        <PubHero />
        <PubFeatured />
        <PubLatest />
        <PubTypes />
        <Footer />
      </main>
    </>
  );
}
