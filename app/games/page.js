"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight, Sparkles } from "lucide-react";
import { games } from "@/data/games";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Our Games", href: "/games" },
  { label: "About Us", href: "/about" },
  { label: "Game Development", href: "/game-development" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Support", href: "/support" },
  { label: "Contact", href: "/contact" },
];

function Logo() {
  return (
    <div className="flex items-center gap-2 font-black tracking-tight text-[#047B58]">
      <div className="relative h-8 w-8 shrink-0 rounded-full border-[6px] border-[#047B58]">
        <span className="absolute -right-1 top-1 h-3 w-3 rounded-full bg-[#9BEAD7]" />
      </div>

      <span className="text-[30px] leading-none lg:text-[34px]">
        Candle
      </span>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 h-[70px] bg-white/75 shadow-[0_2px_18px_rgba(0,0,0,0.06)] backdrop-blur-md">
      <div className="mx-auto grid h-full max-w-[1780px] grid-cols-[auto_auto] items-center px-5 md:px-10 lg:grid-cols-[1fr_auto_1fr] xl:px-16">
        <a href="/" aria-label="Candle home">
          <Logo />
        </a>

        <nav className="hidden items-center justify-center gap-8 text-base font-bold text-[#121A1A] lg:flex xl:gap-12 xl:text-lg">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-[#047B58]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="hidden items-center justify-self-end gap-2 text-base font-bold lg:flex xl:text-lg"
        >
          English <ChevronDown className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="grid h-10 w-10 place-items-center justify-self-end rounded-xl bg-white/70 lg:hidden"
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
              className="block rounded-2xl px-4 py-3 text-base font-black hover:bg-[#FFF2CE]"
            >
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}

export default function GamesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-b from-[#FFE4A8] via-[#FFE8B9] to-[#FFF2CE] text-[#121A1A]">
      <Header />

      <section className="relative px-4 pb-24 pt-32 sm:px-7 md:px-10 lg:pt-40">
        <div className="pointer-events-none absolute -left-28 top-24 h-80 w-80 rounded-full bg-white/45 blur-3xl" />
        <div className="pointer-events-none absolute -right-28 top-72 h-96 w-96 rounded-full bg-[#CFF47C]/60 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-[1360px]"
        >
          <div className="text-center">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-[#047B58]">
              Our Game Portfolio
            </p>

            <h1 className="text-[46px] font-black leading-none tracking-tight sm:text-[62px] md:text-[76px] lg:text-[86px]">
              ALL GAMES
            </h1>

            <p className="mx-auto mt-6 max-w-[760px] text-base font-bold leading-7 text-black/55 sm:text-xl">
              Explore our casual, puzzle, board, sports, runner, and mobile game concepts.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-x-3 gap-y-5 sm:mt-14 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:mt-20 lg:grid-cols-3 xl:grid-cols-4">
            {games.map((game, index) => (
              <motion.article
                key={`${game.slug}-${index}`}
                initial={{ opacity: 0, y: 34, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group overflow-hidden rounded-2xl bg-white shadow-[0_10px_22px_rgba(0,0,0,0.14)] sm:rounded-[34px] sm:shadow-[0_16px_36px_rgba(0,0,0,0.16)]"
              >
                <div
                  className={`relative grid h-[110px] place-items-center overflow-hidden bg-gradient-to-br ${game.bg} sm:h-[340px] lg:h-[360px]`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.55),transparent_38%)]" />

                  <motion.div
                    className="absolute right-5 top-5 z-20 hidden h-12 w-12 place-items-center rounded-2xl bg-white/70 shadow-lg backdrop-blur sm:grid"
                    animate={{ rotate: [0, 12, -12, 0] }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Sparkles className="h-6 w-6 text-[#047B58]" />
                  </motion.div>

                  {game.image ? (
                    <motion.div
                      className="relative z-10 h-[72px] w-[72px] overflow-hidden rounded-2xl shadow-xl sm:h-[240px] sm:w-[240px] sm:rounded-[34px] lg:h-[260px] lg:w-[260px]"
                      animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }}
                      transition={{
                        duration: 3.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <Image
                        src={game.image}
                        alt={`${game.name} game`}
                        fill
                        sizes="(max-width: 640px) 72px, (max-width: 1024px) 240px, 260px"
                        className="object-cover"
                        priority={index < 4}
                        draggable={false}
                      />
                    </motion.div>
                  ) : (
                    <div className="relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-white/50 text-3xl shadow-xl sm:h-[210px] sm:w-[210px] sm:rounded-[34px] sm:text-6xl">
                      🎮
                    </div>
                  )}
                </div>

                <div className="bg-white px-2 py-3 sm:px-6 sm:py-5">
                  <p className="hidden text-xs font-black uppercase tracking-[0.18em] text-[#047B58] sm:block">
                    {game.category}
                  </p>

                  <h2 className="text-center text-[11px] font-black leading-tight sm:mt-2 sm:text-left sm:text-[26px]">
                    {game.name}
                  </h2>

                  <a
                    href={`/games/${game.slug}`}
                    className="mt-3 inline-flex w-full items-center justify-center gap-1 rounded-full bg-[#047B58] px-2 py-2 text-[10px] font-black text-white transition hover:scale-[1.03] sm:mt-5 sm:gap-2 sm:px-6 sm:py-3 sm:text-base"
                  >
                    Open
                    <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}