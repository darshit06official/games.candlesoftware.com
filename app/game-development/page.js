"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  Gamepad2,
  Smartphone,
  Palette,
  Server,
  Rocket,
  CheckCircle,
  Coins,
  BarChart3,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
   { label: "Our Games", href: "/games" },
  { label: "About Us", href: "/about" },
  { label: "Game Development", href: "/game-development" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Support", href: "/support" },
  { label: "Contact", href: "/contact" },
];

const services = [
  {
    title: "Game Concept & Planning",
    text: "We help you convert your idea or reference game into a clear development roadmap. ",
    Icon: Gamepad2,
  },
  {
    title: "Mobile Game Development",
    text: "Unity-based Android and iOS games with smooth controls, clean gameplay, and polished flow.",
    Icon: Smartphone,
  },
  {
    title: "Game UI, Art & Polish",
    text: "Premium UI, animations, icons, posters, screenshots, and store-ready visual assets.",
    Icon: Palette,
  },
  {
    title: "Backend & Live Systems",
    text: "Admin panel, analytics, leaderboard, user data, events, ads, IAP, and scalable backend.",
    Icon: Server,
  },
];

const gameTypes = [
  "Hypercasual Games",
  "Casual Puzzle Games",
  "Board Games",
  "Sports Games",
  "Runner Games",
  "Multiplayer Games",
  "Game Hub Apps",
  "Branded Games",
];

const process = [
  {
    step: "01",
    title: "Share Your Idea",
    text: "Tell us your game concept, reference game, required features, budget, and timeline.",
  },
  {
    step: "02",
    title: "We Plan the Scope",
    text: "We prepare gameplay flow, feature list, art direction, tech stack, and development roadmap.",
  },
  {
    step: "03",
    title: "Development Starts",
    text: "We build the game with regular updates, testing, polish, and performance optimization.",
  },
  {
    step: "04",
    title: "Launch & Support",
    text: "We help with Play Store/App Store assets, ads, analytics, updates, and post-launch support.",
  },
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
        Candle
      </span>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 h-[64px] bg-white/95 shadow-[0_2px_18px_rgba(0,0,0,0.07)] backdrop-blur-md sm:h-[76px]">
      <div className="mx-auto grid h-full max-w-[1780px] grid-cols-[auto_auto] items-center px-4 sm:px-7 md:px-10 lg:grid-cols-[1fr_auto_1fr] xl:px-16">
        <a href="/" aria-label="Candle home">
          <Logo />
        </a>

        <nav className="hidden items-center justify-center gap-7 text-base font-bold text-[#121A1A] lg:flex xl:gap-10 xl:text-lg">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-[#047B58]">
              {item.label}
            </a>
          ))}
        </nav>

        <button className="hidden items-center justify-self-end gap-2 text-base font-bold lg:flex xl:text-lg">
          English <ChevronDown className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="grid h-10 w-10 place-items-center justify-self-end rounded-xl border border-black/10 bg-white lg:hidden"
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
              className="block rounded-2xl px-4 py-3 text-base font-black hover:bg-[#E7FFD7]"
            >
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}

export default function GameDevelopmentPage() {
  return (
    <main className="min-h-screen bg-[#F5FFF0] text-[#121A1A]">
      <Header />

      <section className="relative overflow-hidden bg-gradient-to-b from-[#82EFEA] via-[#A3F4ED] to-[#FAFFF2] px-4 pb-20 pt-32 sm:px-7 md:px-10 lg:pb-28 lg:pt-40">
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-white/45 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#CFF47C]/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1360px] items-center gap-10 lg:grid-cols-[1fr_0.75fr]">
          <div className="text-center lg:text-left">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-[#047B58]">
              Game Development Services
            </p>

            <h1 className="text-[42px] font-black leading-[1.05] tracking-tight sm:text-[62px] lg:text-[82px]">
              Do you want to develop a game?
            </h1>

            <p className="mx-auto mt-6 max-w-[780px] text-base font-bold leading-8 text-black/60 sm:text-xl lg:mx-0 lg:text-2xl">
              Bring your idea, reference game, or half-built project. We will help you plan,
              design, develop, polish, and launch a mobile game that looks professional and
              feels fun to play.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <a
                href="/contact"
                className="rounded-full bg-[#047B58] px-8 py-4 text-base font-black text-white shadow-xl transition hover:scale-[1.03] sm:text-lg"
              >
                Discuss My Game Idea
              </a>

              <a
                href="/case-studies"
                className="rounded-full border-2 border-[#047B58] px-8 py-4 text-base font-black text-[#047B58] transition hover:bg-[#047B58] hover:text-white sm:text-lg"
              >
                View Case Studies
              </a>
            </div>
          </div>

          <div className="relative mx-auto h-[360px] w-full max-w-[420px] lg:h-[500px]">
            <div className="absolute left-1/2 top-1/2 h-[310px] w-[190px] -translate-x-1/2 -translate-y-1/2 rotate-[-10deg] rounded-[34px] border-[10px] border-[#28263A] bg-white shadow-2xl lg:h-[430px] lg:w-[260px]">
              <div className="absolute left-1/2 top-3 h-4 w-20 -translate-x-1/2 rounded-full bg-[#28263A]" />

              <div className="absolute inset-4 top-9 overflow-hidden rounded-[24px] bg-gradient-to-b from-[#DDFEF3] to-[#B6EC72]">
                <div className="absolute bottom-0 h-[40%] w-full bg-gradient-to-b from-[#9BEAD7] to-[#57B33F]" />
                <div className="absolute left-[22%] top-[18%] text-[72px] lg:text-[96px]">🎮</div>
                <div className="absolute right-[15%] top-[42%] text-[54px] lg:text-[72px]">⭐</div>
                <div className="absolute bottom-8 left-[28%] text-[62px] lg:text-[86px]">🚀</div>
              </div>
            </div>

            <div className="absolute left-4 top-16 grid h-20 w-20 place-items-center rounded-2xl bg-blue-700 text-4xl shadow-2xl">
              🧩
            </div>

            <div className="absolute right-2 top-28 grid h-20 w-20 place-items-center rounded-2xl bg-purple-700 text-4xl shadow-2xl">
              🎯
            </div>

            <div className="absolute bottom-16 left-8 grid h-20 w-20 place-items-center rounded-2xl bg-emerald-700 text-4xl shadow-2xl">
              📱
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#CFF47C] px-4 py-16 sm:px-7 md:px-10 lg:py-24">
        <div className="mx-auto max-w-[1360px]">
          <div className="mx-auto max-w-[900px] text-center">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-[#047B58]">
              What We Build
            </p>

            <h2 className="text-[38px] font-black leading-tight sm:text-[56px] lg:text-[72px]">
              Complete game development from idea to launch
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.Icon;

              return (
                <article
                  key={service.title}
                  className="rounded-[30px] bg-white p-7 shadow-[0_16px_34px_rgba(0,0,0,.12)] transition hover:-translate-y-2"
                >
                  <div className="mb-7 grid h-20 w-20 place-items-center rounded-[24px] bg-[#E7FFD7]">
                    <Icon className="h-12 w-12 text-[#047B58]" />
                  </div>

                  <h3 className="text-xl font-black leading-tight sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-base font-semibold leading-7 text-black/55">
                    {service.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F5FFF0] px-4 py-16 sm:px-7 md:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1360px] gap-10 lg:grid-cols-[0.8fr_1fr]">
          <div>
            <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-[#047B58]">
              Game Types
            </p>

            <h2 className="text-[38px] font-black leading-tight sm:text-[56px] lg:text-[68px]">
              We can build different types of mobile games
            </h2>

            <p className="mt-5 text-lg font-bold leading-8 text-black/60">
              Whether you want a simple hypercasual game or a complete multiplayer game
              system, we can plan the right version based on your budget and timeline.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {gameTypes.map((type) => (
              <div
                key={type}
                className="flex items-center gap-4 rounded-[24px] bg-white p-5 shadow-[0_12px_28px_rgba(0,0,0,.1)]"
              >
                <CheckCircle className="h-7 w-7 shrink-0 text-[#047B58]" />
                <span className="text-lg font-black">{type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#28263A] px-4 py-16 text-white sm:px-7 md:px-10 lg:py-24">
        <div className="mx-auto max-w-[1360px]">
          <div className="mx-auto max-w-[900px] text-center">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-[#9BEAD7]">
              Our Process
            </p>

            <h2 className="text-[38px] font-black leading-tight sm:text-[56px] lg:text-[72px]">
              A clear process for building your game
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-4">
            {process.map((item) => (
              <article
                key={item.step}
                className="rounded-[30px] bg-white/8 p-7 ring-1 ring-white/10"
              >
                <p className="text-[44px] font-black text-[#9BEAD7]">{item.step}</p>

                <h3 className="mt-4 text-2xl font-black">{item.title}</h3>

                <p className="mt-4 text-base font-semibold leading-7 text-white/60">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#CFF47C] px-4 py-16 sm:px-7 md:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1360px] gap-6 lg:grid-cols-3">
          <div className="rounded-[34px] bg-white p-8 shadow-[0_16px_34px_rgba(0,0,0,.12)]">
            <Coins className="h-14 w-14 text-[#047B58]" />
            <h3 className="mt-6 text-2xl font-black">Monetization Ready</h3>
            <p className="mt-4 font-semibold leading-7 text-black/55">
              Ads, rewarded ads, IAP, store assets, and game economy planning.
            </p>
          </div>

          <div className="rounded-[34px] bg-white p-8 shadow-[0_16px_34px_rgba(0,0,0,.12)]">
            <BarChart3 className="h-14 w-14 text-[#047B58]" />
            <h3 className="mt-6 text-2xl font-black">Analytics Focused</h3>
            <p className="mt-4 font-semibold leading-7 text-black/55">
              Track users, retention, performance, and gameplay improvements.
            </p>
          </div>

          <div className="rounded-[34px] bg-[#047B58] p-8 text-white shadow-[0_16px_34px_rgba(0,0,0,.16)]">
            <Rocket className="h-14 w-14" />
            <h3 className="mt-6 text-2xl font-black">Launch Support</h3>
            <p className="mt-4 font-semibold leading-7 text-white/70">
              Build, test, polish, publish, and improve your game after launch.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5FFF0] px-4 py-16 sm:px-7 md:px-10 lg:py-24">
        <div className="mx-auto max-w-[1000px] rounded-[36px] bg-[#047B58] p-8 text-center text-white shadow-2xl sm:p-12">
          <h2 className="text-[34px] font-black leading-tight sm:text-[52px]">
            Ready to develop your game?
          </h2>

          <p className="mx-auto mt-5 max-w-[720px] text-base font-semibold leading-8 text-white/70 sm:text-xl">
            Send your game idea or reference link. We will suggest features, timeline,
            development scope, and the right roadmap.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-white px-9 py-4 text-base font-black text-[#047B58] transition hover:scale-[1.03] sm:text-lg"
          >
            Start a Conversation
          </a>
        </div>
      </section>

      <footer className="bg-[#28263A] px-4 py-10 text-center text-white sm:px-7">
        <div className="mx-auto max-w-[520px]">
          <Logo light />
          <p className="mt-5 text-sm font-semibold leading-7 text-white/55">
            Candle Games creates playful mobile games and helps clients turn ideas into
            polished, launch-ready products.
          </p>
        </div>
      </footer>
    </main>
  );
}