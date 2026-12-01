"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Story {
  tag: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

const STORIES: Story[] = [
  {
    tag: "Agriculture",
    title: "Boosting Yields, Improving Lives",
    description:
      "Climate-smart agriculture research increased productivity and strengthened food security.",
    image: "/images/story-agriculture.png",
    href: "/research/case-studies",
  },
  {
    tag: "Governance",
    title: "Evidence for Better Policies",
    description:
      "Research informed reforms that improved governance and public decision-making.",
    image: "/images/story-governance.png",
    href: "/research/case-studies",
  },
  {
    tag: "Education",
    title: "Better Learning Outcomes",
    description:
      "Education initiatives expanded access to quality learning and skills development.",
    image: "/images/story-education.png",
    href: "/research/case-studies",
  },
];

const GAP = 24;

export default function StoriesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const progress = max > 0 ? el.scrollLeft / max : 0;
    setActive(Math.round(progress * (STORIES.length - 1)));
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  function next() {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + GAP : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step, behavior: "smooth" });
  }

  function goTo(index: number) {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({
      left: (max * index) / (STORIES.length - 1),
      behavior: "smooth",
    });
  }

  return (
    <section className="relative overflow-hidden px-5 py-12 sm:px-6 lg:py-16">
      {/* Soft green glow, bottom-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(22,163,74,0.08),transparent_50%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-[7%] top-6 hidden aspect-[1/1.15] w-[190px] opacity-70 lg:block"
      >
        <Image
          src="/images/africa-contour.png"
          alt=""
          fill
          sizes="190px"
          className="object-contain"
        />
      </div>

      <div className="relative mx-auto lg:w-[min(1247px,86.6vw)]">
        <div className="mx-auto max-w-[620px] text-center">
          <span className="flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.08em] lg:text-sm text-[color:var(--emerald)]">
            <span>•</span>
            Our Research Stories
          </span>
          <h2 className="mt-4 text-[28px] font-bold leading-[1.18] tracking-tight text-[color:var(--heading)] sm:text-[2.6rem]">
            Research Making a Difference
            <br />
            <span className="text-[color:var(--emerald)]">Across Africa.</span>
          </h2>
          <span className="mx-auto mt-5 block h-0.5 w-14 bg-[color:var(--emerald)]" />
          <p className="mt-6 text-base leading-6 lg:text-[15px] lg:leading-[1.75] text-[color:var(--body)]">
            Discover how evidence-based research is improving livelihoods,
            informing policy, and creating sustainable change across
            communities.
          </p>
        </div>

        <div className="relative mt-10">
          <div
            ref={trackRef}
            onScroll={update}
            className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3"
          >
            {STORIES.map((story) => (
              <article
                key={story.title}
                data-card
                className="shrink-0 basis-[calc(100%-24px)] snap-start sm:basis-[calc((100%-24px)/2)] lg:basis-[calc((100%-48px)/3)]"
              >
                <Link
                  href={story.href}
                  className="group relative block h-[550px] overflow-hidden rounded-3xl bg-white shadow-sm shadow-slate-900/5 lg:h-[600px]"
                >
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 90vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-[276px] left-6 rounded-lg bg-[color:var(--emerald)] px-3 py-2 text-sm font-medium text-white lg:bottom-[248px]">
                    {story.tag}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 flex h-[248px] flex-col rounded-t-3xl bg-white px-5 pb-6 pt-8 lg:h-[227px] lg:p-6">
                    <h3 className="text-[22px] font-semibold leading-[26px] text-[color:var(--heading)] lg:text-[26px] lg:leading-[31px]">
                      {story.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-5 text-[color:var(--body)] lg:text-base lg:leading-7">
                      {story.description}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 text-base font-semibold text-[color:var(--emerald)]">
                      Read More
                      <ArrowRight
                        size={20}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next story"
            className="absolute right-2 top-[170px] z-10 hidden h-12 w-12 items-center justify-center rounded-full bg-white/95 text-[color:var(--emerald)] shadow-lg ring-1 ring-slate-100 backdrop-blur transition-colors hover:bg-white lg:right-0 lg:flex lg:h-16 lg:w-16 lg:translate-x-1/3"
          >
            <ArrowRight size={24} />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-1.5">
          {STORIES.map((story, i) => (
            <button
              key={story.title}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to story ${i + 1}`}
              aria-current={i === active}
              className={`h-2 rounded-full transition-all ${
                i === active
                  ? "w-5 bg-[color:var(--emerald)] lg:w-8"
                  : "w-2 bg-slate-200 hover:bg-slate-300"
              }`}
            />
          ))}
        </div>

        <Link
          href="/research/case-studies"
          className="mx-auto mt-8 flex h-16 w-fit items-center gap-3 whitespace-nowrap rounded-2xl border-2 border-[color:var(--emerald)] px-5 text-sm lg:mt-10 lg:h-[72px] lg:px-7 lg:text-xl font-semibold text-[color:var(--emerald)] transition-colors hover:bg-emerald-50"
        >
          <span className="lg:hidden">View All News &amp; Events</span>
          <span className="hidden lg:inline">View All Impact Stories</span>
          <ArrowRight size={24} />
        </Link>
      </div>
    </section>
  );
}
