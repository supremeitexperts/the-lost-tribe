// app/menu/page.jsx
"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MENU_SECTIONS } from "@/data/menu";

const slug = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const heroHighlights = [
  "Lamb Shank Pulao",
  "Mix Grill Platter (Serves 2–4)",
  "Kachi Biryani",
];

export default function MenuPage() {
  const shouldReduce = useReducedMotion();

  const sections = useMemo(
    () => MENU_SECTIONS.map((s) => ({ ...s, domId: s.id || slug(s.title) })),
    []
  );

  const [activeId, setActiveId] = useState(sections[0]?.domId);
  const chipRefs = useRef({});
  const clickLock = useRef(0);

  // Highlight the section currently on screen
  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.domId))
      .filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        if (Date.now() < clickLock.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: 0 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [sections]);

  // Keep the active chip visible in the scrolling chip bar
  useEffect(() => {
    const chip = chipRefs.current[activeId];
    const bar = chip?.parentElement;
    if (!chip || !bar) return;
    const left = chip.offsetLeft - bar.clientWidth / 2 + chip.clientWidth / 2;
    bar.scrollTo({ left, behavior: shouldReduce ? "auto" : "smooth" });
  }, [activeId, shouldReduce]);

  const goTo = (id) => {
    setActiveId(id);
    clickLock.current = Date.now() + 900;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: shouldReduce ? "auto" : "smooth", block: "start" });
  };

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduce ? 0 : 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <main className="relative min-h-screen bg-bg text-fg flex flex-col">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_0%_0%,rgba(251,191,36,0.16),transparent_60%),radial-gradient(circle_at_100%_100%,rgba(56,189,248,0.12),transparent_55%)]" />

      {/* HERO */}
      <motion.section
        initial="hidden"
        animate="show"
        variants={fadeUp}
        className="relative overflow-hidden border-b border-white/10"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="h-full w-full bg-[url('/images/menu-hero.jpg')] bg-cover bg-center opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/50" />
          <div className="absolute -right-24 bottom-[-6rem] h-80 w-80 rounded-full bg-gradient-to-tr from-amber-400/35 via-amber-300/10 to-transparent blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pt-10 pb-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.9fr)] md:pt-24 md:pb-16">
          <div className="max-w-xl space-y-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-black/50 px-4 py-1 text-[11px] font-medium uppercase tracking-[0.28em] text-amber-200/90">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              Our menu · 100% halal
            </p>

            <div>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-[3.1rem]">
                Slow fire.{" "}
                <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-rose-300 bg-clip-text text-transparent">
                  Honest flavors.
                </span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 md:text-base">
                Mandi, karahi, BBQ, biryani and more, cooked fresh in Upper Darby.
                Pick a section below to jump straight to it.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => goTo(sections[0]?.domId)}
                className="rounded-full bg-amber-400 px-6 py-2.5 text-sm font-semibold text-black shadow-[0_18px_40px_rgba(251,191,36,0.55)] transition hover:translate-y-[1px] hover:bg-amber-300"
              >
                Browse the menu
              </button>
              <a
                href="tel:+16108626680"
                className="rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-semibold text-white/90 backdrop-blur-md hover:border-amber-300/70 hover:text-amber-200"
              >
                Call to order
              </a>
            </div>
          </div>

          <motion.div variants={fadeUp} className="relative hidden items-center justify-end md:flex">
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-black/70 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/menu-hero.jpg"
                  alt="Shared plates at The Lost Tribe"
                  fill
                  sizes="(min-width: 768px) 380px, 100vw"
                  className="object-cover brightness-[0.95]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                <div className="absolute left-4 top-4 rounded-full bg-black/65 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-white/80">
                  Chef&apos;s table
                </div>
              </div>

              <div className="space-y-3 px-4 pb-4 pt-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-amber-200">
                  House favorites
                </p>
                <ul className="space-y-1.5 text-sm text-white/85">
                  {heroHighlights.map((dish) => (
                    <li key={dish} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                      <span>{dish}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* STICKY CATEGORY BAR (sits under the fixed site header) */}
      <nav
        aria-label="Menu sections"
        className="sticky top-16 z-30 border-b border-white/10 bg-black/85 backdrop-blur supports-[backdrop-filter]:bg-black/70 md:top-18"
      >
        <div className="relative mx-auto max-w-6xl">
          <div className="no-scrollbar flex gap-2 overflow-x-auto scroll-px-4 px-4 py-3">
            {sections.map((s) => {
              const isActive = s.domId === activeId;
              return (
                <button
                  key={s.domId}
                  ref={(el) => (chipRefs.current[s.domId] = el)}
                  onClick={() => goTo(s.domId)}
                  className={[
                    "whitespace-nowrap rounded-full px-4 py-2 text-sm border transition",
                    isActive
                      ? "bg-amber-400 text-black border-amber-400 font-semibold"
                      : "bg-white/5 hover:bg-white/10 text-white/80 border-white/10",
                  ].join(" ")}
                  aria-current={isActive ? "true" : undefined}
                >
                  {titleCase(s.title)}
                </button>
              );
            })}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/90 to-transparent" />
        </div>
      </nav>

      {/* ALL SECTIONS, ONE SCROLL */}
      <div className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-6 md:pt-10">
        {sections.map((s, idx) => (
          <section
            key={s.domId}
            id={s.domId}
            className="scroll-mt-[136px] pb-10 md:scroll-mt-[150px] md:pb-14"
          >
            <h2 className="mb-4 flex items-center gap-3 text-xl font-semibold tracking-tight text-amber-100 md:mb-6 md:text-3xl">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-amber-300/40 bg-black/60 text-xs text-amber-200">
                {String(idx + 1).padStart(2, "0")}
              </span>
              {s.title}
            </h2>

            <div className="grid gap-3 md:grid-cols-2 md:gap-4">
              {s.items?.map((it) => (
                <MenuItemCard key={it.name} item={it} />
              ))}
            </div>
          </section>
        ))}

        <div className="mt-2 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-black/65 px-5 py-6 md:flex-row md:items-center">
          <div>
            <p className="text-lg font-semibold">Ready to eat?</p>
            <p className="text-white/60">
              Dine in, take out, or call ahead. Catering with 1–2 days&apos; notice.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+16108626680"
              className="rounded-full bg-amber-500/90 px-5 py-3 font-semibold text-black transition hover:bg-amber-400"
            >
              Call (610) 862-6680
            </a>
            <Link
              href="/reservations"
              className="rounded-full border border-white/20 px-5 py-3 font-semibold text-white/90 transition hover:border-amber-300/70 hover:text-amber-200"
            >
              Book a table
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

function titleCase(t) {
  return t
    .toLowerCase()
    .replace(/(^|[\s-])([a-z])/g, (m, a, b) => a + b.toUpperCase())
    .replace(/\bBbq\b/, "BBQ")
    .replace(/\bTlt\b/, "TLT")
    .replace(/ (Of|And|The) /g, (m) => m.toLowerCase());
}

function MenuItemCard({ item }) {
  const hasDesc = item.desc && item.desc.trim().length > 0;
  const imgSrc = item.img || "/images/menu-hero.jpg";
  const prices = String(item.price || "")
    .split(" · ")
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="group relative flex gap-3 rounded-2xl border border-white/10 bg-black/70 p-3 shadow-[0_14px_40px_rgba(0,0,0,0.55)] transition hover:border-amber-400/35 hover:bg-black/80 sm:gap-4 sm:p-4">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-28">
        <Image
          src={imgSrc}
          alt={item.name}
          fill
          sizes="(min-width: 640px) 112px, 80px"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-semibold leading-snug text-white">{item.name}</p>
        {prices.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {prices.map((p) => (
              <span
                key={p}
                className="rounded-full border border-amber-500/30 bg-amber-400/15 px-2.5 py-0.5 text-[13px] font-semibold text-amber-100"
              >
                {p}
              </span>
            ))}
          </div>
        )}
        {hasDesc && (
          <p className="mt-2 text-[13px] leading-relaxed text-white/65 sm:text-sm">
            {item.desc}
          </p>
        )}
      </div>
    </div>
  );
}
