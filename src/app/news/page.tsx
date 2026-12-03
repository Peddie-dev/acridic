import type { Metadata } from "next";
import NewsHero from "@/Components/news/NewsHero";
import NewsList from "@/Components/news/NewsList";
import NewsBanner from "@/Components/news/NewsBanner";
import Footer from "@/Components/Footer";
import Navbar from "@/Components/Navbar";

export const metadata: Metadata = {
  title: "News & Events | ACRIDC-Africa",
  description:
    "The latest news, reports, partnerships and events from ACRIDC-Africa and our research community.",
};

export default function NewsPage() {
  return (
    <>
      <Navbar />
      <main className="relative z-0 overflow-x-clip bg-[#F8FAFC]">
        <NewsHero />
        <NewsList />
        <NewsBanner />
        <Footer />
      </main>
    </>
  );
}
