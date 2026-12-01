import type { Metadata } from "next";
import ResHero from "@/Components/research-resource-library/ResHero";
import ResFeatured from "@/Components/research-resource-library/ResFeatured";
import ResTypes from "@/Components/research-resource-library/ResTypes";
import ResLatest from "@/Components/research-resource-library/ResLatest";
import Footer from "@/Components/Footer";
import Navbar from "@/Components/Navbar";

export const metadata: Metadata = {
  title: "Resource Library | ACRIDC-Africa",
  description:
    "Access practical tools, datasets, publications, templates, and learning materials that support research, strengthen policy, and drive sustainable development across Africa.",
};

export default function ResourceLibraryPage() {
  return (
    <>
      <Navbar />
      <main className="relative z-0 overflow-x-clip bg-[#F8FAFC]">
        <ResHero />
        <ResFeatured />
        <ResTypes />
        <ResLatest />
        <Footer />
      </main>
    </>
  );
}
