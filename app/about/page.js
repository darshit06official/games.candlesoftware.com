"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { articles } from "@/data/articles";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Our Games", href: "/games" },
  { label: "About Us", href: "/about" },
  { label: "Game Development", href: "/game-development" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Support", href: "/support" },
  { label: "Contact", href: "/contact" },
];

const values = [
  { title: "Pursue Perfection", icon: "💎" },
  { title: "Empower Users", icon: "👥" },
  { title: "Trust and Cooperation", icon: "🤝" },
  { title: "Spare No Efforts", icon: "🚀" },
];

function Logo({ light = false }) {
  return (
    <div
      className={`flex items-center gap-2 font-black tracking-tight ${
        light ? "text-white" : "text-[#047B58]"
      }`}
    >
      <div
        className={`relative h-7 w-7 shrink-0 rounded-full border-[5px] sm:h-8 sm:w-8 sm:border-[6px] lg:h-9 lg:w-9 lg:border-[7px] ${
          light ? "border-white" : "border-[#047B58]"
        }`}
      >
        <span className="absolute -right-1 top-0.5 h-2.5 w-2.5 rounded-full bg-[#9BEAD7] sm:top-1 sm:h-3 sm:w-3" />
      </div>

      <span className="text-[25px] leading-none sm:text-[30px] lg:text-[34px]">
        Candle Games
      </span>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isLight = !scrolled && !open;

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 h-[64px] transition-all duration-300 sm:h-[76px] ${
        scrolled || open
          ? "bg-white/95 shadow-[0_2px_18px_rgba(0,0,0,0.07)] backdrop-blur-md"
          : "bg-transparent shadow-none"
      }`}
    >
      <div className="mx-auto grid h-full max-w-[1780px] grid-cols-[auto_auto] items-center px-4 sm:px-7 md:px-10 lg:grid-cols-[1fr_auto_1fr] xl:px-16">
        <a href="/" aria-label="Candle home">
          <Logo light={isLight} />
        </a>

        <nav
          className={`hidden items-center justify-center gap-7 text-base font-bold lg:flex xl:gap-10 xl:text-lg 2xl:gap-14 ${
            isLight ? "text-white" : "text-[#121A1A]"
          }`}
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-[#CFF47C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className={`hidden items-center justify-self-end gap-2 text-base font-bold lg:flex xl:text-lg ${
            isLight ? "text-white" : "text-[#121A1A]"
          }`}
        >
          English <ChevronDown className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className={`grid h-10 w-10 place-items-center justify-self-end rounded-xl border border-black/10 lg:hidden ${
            open || scrolled
              ? "bg-white text-[#121A1A]"
              : "bg-white/20 text-white backdrop-blur"
          }`}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open ? (
        <div className="absolute left-0 right-0 top-full bg-white px-4 py-4 shadow-xl lg:hidden">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-base font-black text-[#121A1A] hover:bg-[#E7FFD7]"
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            className="mt-2 flex w-full items-center justify-between rounded-2xl bg-[#E7FFD7] px-4 py-3 text-base font-black text-[#121A1A]"
          >
            English <ChevronDown className="h-5 w-5" />
          </button>
        </div>
      ) : null}
    </header>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-[#121A1A]">
      <Header />

      <section className="relative overflow-hidden bg-[#08764F] px-4 pb-16 pt-28 text-white sm:px-7 md:px-10 lg:pb-20 lg:pt-32">
        <div className="absolute right-0 top-0 hidden h-full w-[360px] opacity-25 lg:block">
          <div className="absolute right-10 top-16 text-[160px]">🌰</div>
          <div className="absolute right-24 top-28 text-[90px]">🎮</div>
          <div className="absolute right-8 top-8 text-[50px]">⭐</div>
        </div>

        <div className="mx-auto max-w-[1360px]">
          <div className="mx-auto max-w-[520px] lg:ml-[44%] lg:mr-0">
            <p className="text-lg font-black uppercase tracking-wide text-white/70">
              OUR VISION
            </p>

            <h1 className="mt-3 text-[34px] font-black leading-tight sm:text-[44px] lg:text-[52px]">
              Iterate to Greatness
            </h1>
          </div>
        </div>
      </section>

      <section className="bg-[#CFF47C] px-4 py-14 sm:px-7 md:px-10 lg:py-20">
        <div className="mx-auto grid max-w-[760px] gap-10 md:grid-cols-[220px_1fr]">
          <h2 className="text-2xl font-black lg:text-3xl">OUR MISSION</h2>

          <p className="text-base font-bold leading-7">
            We are dedicated to creating evergreen games for everyone.
          </p>

          <h2 className="text-2xl font-black lg:text-3xl">OUR STORY</h2>

          <div className="text-base font-semibold leading-7">
            <p>
              Candle Games is a casual game development studio focused on
              creating simple, polished, and memorable mobile games for global
              players.
            </p>

            <p className="mt-5">
              Driven by the vision of “iterate to greatness,” we believe great
              games are not built in one step. They are improved through better
              gameplay, better visuals, better performance, and better player
              experience.
            </p>

            <p className="mt-5">
              Today, our portfolio includes casual, board, runner, simulation,
              sports, and multi-game app concepts, with a focus on premium
              polish and mobile-first gameplay.
            </p>
          </div>

          <h2 className="text-2xl font-black lg:text-3xl">OUR VALUES</h2>

          <div className="grid gap-4">
            {values.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between rounded-2xl bg-white/85 px-5 py-4 shadow-sm"
              >
                <span className="text-base font-black">{item.title}</span>
                <span className="text-4xl">{item.icon}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-7 md:px-10 lg:py-24">
        <div className="mx-auto max-w-[920px]">
          <div className="text-center">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-[#047B58]">
              Blog
            </p>

            <h2 className="mt-3 text-[34px] font-black leading-tight sm:text-[46px]">
              LATEST ARTICLES
            </h2>

            <p className="mx-auto mt-4 max-w-[680px] text-base font-bold leading-7 text-black/55 sm:text-lg">
              Read updates, game development insights, studio stories, and
              mobile game growth ideas from Candle Games.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/about/${article.slug}`}
                className="group overflow-hidden rounded-2xl bg-[#F6FAF6] p-3 shadow-[0_12px_30px_rgba(0,0,0,0.08)] transition hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(0,0,0,0.12)]"
              >
                <div
                  className={`relative h-[170px] overflow-hidden rounded-xl bg-gradient-to-br ${article.bg}`}
                >
                  <Image
                    src={article.poster}
                    alt={article.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 460px"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="px-2 pb-2 pt-4">
                  <h3 className="text-base font-black leading-snug sm:text-lg">
                    {article.title}
                  </h3>

                  <p className="mt-2 text-xs font-bold text-black/45">
                    {article.category}, {article.date}
                  </p>

                  <p className="mt-3 text-sm font-semibold leading-6 text-black/55">
                    {article.shortDescription}
                  </p>

                  <div className="mt-4 flex justify-end text-xl font-black text-[#047B58] transition group-hover:translate-x-1">
                    →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#08764F] px-4 py-10 text-center text-white sm:px-7">
        <div className="flex justify-center">
          <Logo light />
        </div>

        <p className="mx-auto mt-5 max-w-[520px] text-sm font-semibold leading-7 text-white/60">
          Candle Games creates playful mobile games and helps clients turn game
          ideas into polished, launch-ready products.
        </p>

        <p className="mt-8 text-xs font-bold text-white/40">
          © 2026 Candle Games. All rights reserved.
        </p>
      </footer>
    </main>
  );
}