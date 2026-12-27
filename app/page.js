"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ChevronDown,
  ArrowDown,
  Menu,
  X,
  Gamepad2,
  Smartphone,
  Palette,
  Rocket,
  Mail,
} from "lucide-react";

const stats = [
  { value: "16+", label: "Popular Games" },
  { value: "230+", label: "Countries and Regions" },
  { value: "12K+", label: "MAU" },
  { value: "165K+", label: "Downloads" },
];

const games = [
  {name: "Hero Kingdom",image: "/games/herokingdom.webp",bg: "from-amber-200 to-orange-100",},
  {name: "Grow Man",image: "/games/growman.webp",bg: "from-lime-200 to-lime-50",},
  {name: "Pocket Pool Master",image: "/games/pocketpoolmaster.webp",bg: "from-purple-700 to-violet-400",},
  {name: "Running Beast",image: "/games/runningbeast.webp",bg: "from-sky-100 to-white",},
  {name: "Skillzone",image: "/games/skillzone.webp",bg: "from-emerald-800 to-green-500",},
  {name: "Candle Mart",image: "/games/candlemart.webp",bg: "from-slate-900 to-fuchsia-200",},

  {name: "Ludo House",image: "/games/ludohouse.webp",bg: "from-slate-900 to-fuchsia-200",},
  {name: "Carrom House",image: "/games/carromhouse.webp",bg: "from-slate-900 to-fuchsia-200",},


];











const scrollingGames = [...games, ...games];

const navLinks = [
  { label: "Our Games", href: "/games" },
  { label: "About Us", href: "/about" },
  { label: "Game Development", href: "/game-development" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Support", href: "/support" },
  { label: "Contact", href: "/contact" },
];

const heroWords = ["Create", "evergreen", "games", "for", "everyone."];
const heroParticles = Array.from({ length: 18 }, (_, index) => index);

const developmentServices = [
  {
    title: "You bring the idea",
    text: "Tell us your game concept, reference game, target audience, and the feeling you want players to have.",
    Icon: Gamepad2,
  },
  {
    title: "We shape the gameplay",
    text: "We design the core loop, levels, controls, UI flow, rewards, and the complete development roadmap.",
    Icon: Smartphone,
  },
  {
    title: "We make it feel premium",
    text: "From visuals and animations to icons, screenshots, sound feel, and store-ready presentation — we polish every detail.",
    Icon: Palette,
  },
  {
    title: "We help you launch",
    text: "Ads, IAP, analytics, backend, leaderboard, admin panel, Play Store/App Store support, and post-launch updates.",
    Icon: Rocket,
  },
];

const caseStudies = [
  {
    title: "Pocket Pool Master",
    category: "Sports Game",
    icon: "🎱",
    bg: "from-emerald-200 to-cyan-100",
    result: "Smooth 8-ball pool gameplay with clean physics, modern UI, and mobile-first controls.",
    points: ["Realistic ball movement", "Premium menu UI", "Rewarded ads ready"],
  },
  {
    title: "Carrom House",
    category: "Board Game",
    icon: "🪙",
    bg: "from-amber-200 to-lime-100",
    result: "Classic carrom experience redesigned for quick casual sessions and easy onboarding.",
    points: ["Touch-friendly controls", "Clean match flow", "Store-ready visuals"],
  },
  {
    title: "Running Beast",
    category: "Endless Runner",
    icon: "🐺",
    bg: "from-orange-200 to-red-100",
    result: "Fast runner concept with stronger game identity, better poster direction, and launch assets.",
    points: ["Character-focused theme", "Simple game loop", "Marketing assets"],
  },
];

function Logo({ light = false }) {
  return (
    <div className={`flex items-center gap-2 font-black tracking-tight ${light ? "text-white" : "text-[#047B58]"}`}>
      <div className={`relative h-7 w-7 shrink-0 rounded-full border-[5px] sm:h-8 sm:w-8 sm:border-[6px] lg:h-9 lg:w-9 lg:border-[7px] ${light ? "border-white" : "border-[#047B58]"}`}>
        <span className="absolute -right-1 top-0.5 h-2.5 w-2.5 rounded-full bg-[#9BEAD7] sm:top-1 sm:h-3 sm:w-3" />
      </div>
      <span className="text-[25px] leading-none sm:text-[30px] lg:text-[34px]">Candle Games</span>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 h-[64px] transition-all duration-300 sm:h-[76px] ${
        scrolled || open
          ? "bg-white/95 shadow-[0_2px_18px_rgba(0,0,0,0.07)] backdrop-blur-md"
          : "bg-transparent shadow-none"
      }`}
    >
      <div className="mx-auto grid h-full max-w-[1780px] grid-cols-[auto_auto] items-center px-4 sm:px-7 md:px-10 lg:grid-cols-[1fr_auto_1fr] xl:px-16">
        <a href="#home" aria-label="Candle home">
          <Logo />
        </a>

        <nav className="hidden items-center justify-center gap-7 text-base font-bold text-[#121A1A] lg:flex xl:gap-10 xl:text-lg 2xl:gap-14 2xl:text-[20px]">
          {navLinks.map((navItem) => (
            <a key={navItem.href} href={navItem.href} className="transition hover:text-[#047B58]">
              {navItem.label}
            </a>
          ))}
        </nav>

        <button className="hidden items-center justify-self-end gap-2 text-base font-bold lg:flex xl:text-lg 2xl:text-[20px]">
          English <ChevronDown className="h-5 w-5 xl:h-6 xl:w-6" />
        </button>

        <button
          onClick={() => setOpen((prev) => !prev)}
          className={`grid h-10 w-10 place-items-center justify-self-end rounded-xl border border-black/10 lg:hidden ${
            scrolled || open ? "bg-white" : "bg-white/40 backdrop-blur"
          }`}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-full bg-white px-4 py-4 shadow-xl lg:hidden">
          {navLinks.map((navItem) => (
            <a
              key={navItem.href}
              href={navItem.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-base font-black hover:bg-[#E7FFD7] sm:text-lg"
            >
              {navItem.label}
            </a>
          ))}
          <button className="mt-2 flex w-full items-center justify-between rounded-2xl bg-[#E7FFD7] px-4 py-3 text-base font-black sm:text-lg">
            English <ChevronDown className="h-5 w-5" />
          </button>
        </div>
      )}
    </header>
  );
}

export default function Page() {
  const sliderRef = useRef(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);











useEffect(() => {
  const slider = sliderRef.current;
  if (!slider) return;

  let animationFrameId;
  let lastTime = performance.now();
  const speed = 200; // speed badhani ho to 60/80 kar sakte ho

  const animateSlider = (currentTime) => {
    const deltaTime = currentTime - lastTime;
    lastTime = currentTime;

    if (!isDraggingRef.current) {
      slider.scrollLeft += (speed * deltaTime) / 1000;

      const maxScrollLeft = slider.scrollWidth - slider.clientWidth;
      const resetPoint = maxScrollLeft / 2;

      if (slider.scrollLeft >= resetPoint) {
        slider.scrollLeft = 0;
      }
    }

    animationFrameId = requestAnimationFrame(animateSlider);
  };

  animationFrameId = requestAnimationFrame(animateSlider);

  return () => {
    cancelAnimationFrame(animationFrameId);
  };
}, []);



























  const handleSliderPointerDown = (event) => {
    const slider = sliderRef.current;
    if (!slider) return;

    isDraggingRef.current = true;
    dragStartXRef.current = event.clientX;
    dragStartScrollRef.current = slider.scrollLeft;
    slider.setPointerCapture?.(event.pointerId);
  };

  const handleSliderPointerMove = (event) => {
    const slider = sliderRef.current;
    if (!slider || !isDraggingRef.current) return;

    event.preventDefault();
    const walk = (event.clientX - dragStartXRef.current) * 1.25;
    slider.scrollLeft = dragStartScrollRef.current - walk;
  };

  const stopSliderDrag = (event) => {
    isDraggingRef.current = false;
    const slider = sliderRef.current;
    if (slider && event?.pointerId !== undefined) {
      slider.releasePointerCapture?.(event.pointerId);
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#CFF47C] text-[#121A1A]">
      <Header />

      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-b from-[#82EFEA] via-[#A3F4ED] to-[#FAFFF2] pt-[64px] sm:pt-[76px] lg:h-[860px]"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {heroParticles.map((particle) => (
            <motion.span
              key={particle}
              className="absolute rounded-full bg-white/45 shadow-[0_0_30px_rgba(255,255,255,0.45)]"
              style={{
                width: 8 + (particle % 4) * 6,
                height: 8 + (particle % 4) * 6,
                left: `${(particle * 17) % 96}%`,
                top: `${12 + ((particle * 19) % 76)}%`,
              }}
              animate={{
                y: [0, -22, 0],
                x: [0, particle % 2 === 0 ? 16 : -16, 0],
                opacity: [0.25, 0.75, 0.25],
                scale: [1, 1.25, 1],
              }}
              transition={{
                duration: 5 + (particle % 5),
                repeat: Infinity,
                ease: "easeInOut",
                delay: particle * 0.12,
              }}
            />
          ))}
        </div>
        <div className="mx-auto grid min-h-[680px] max-w-[1500px] grid-cols-1 items-center gap-6 px-4 py-8 sm:min-h-[720px] sm:px-7 md:px-10 lg:h-[790px] lg:min-h-0 lg:grid-cols-2 lg:gap-8 lg:py-0 xl:px-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative order-2 flex min-h-[330px] justify-center sm:min-h-[430px] lg:order-1 lg:min-h-[560px] lg:justify-end"
          >
            <motion.div
              className="absolute left-[6%] top-[18%] h-8 w-20 rounded-full bg-white/90 sm:h-12 sm:w-28 lg:h-16 lg:w-36"
              animate={{ x: [0, 24, 0], y: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-[24%] left-[2%] h-8 w-20 rounded-full bg-white/95 sm:h-11 sm:w-24 lg:h-14 lg:w-28"
              animate={{ x: [0, -18, 0], y: [0, 8, 0] }}
              transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative h-[320px] w-[180px] rotate-[-10deg] rounded-[28px] border-[8px] border-[#28263A] bg-[#DFFCF2] shadow-2xl sm:h-[420px] sm:w-[238px] sm:rounded-[36px] sm:border-[11px] lg:h-[530px] lg:w-[300px] lg:rounded-[42px] lg:border-[13px]"
            >
              <div className="absolute left-1/2 top-2 h-3 w-16 -translate-x-1/2 rounded-full bg-[#28263A] sm:top-3 sm:h-4 sm:w-20 lg:h-5 lg:w-24" />
              <div className="absolute inset-3 top-7 overflow-hidden rounded-[20px] bg-gradient-to-b from-[#DDFEF3] to-[#B6EC72] sm:inset-4 sm:top-9 sm:rounded-[25px] lg:inset-5 lg:top-10 lg:rounded-[28px]">
                <motion.div
                  className="absolute left-[-30%] top-[13%] z-10 h-6 w-20 rounded-full bg-white/80 sm:h-8 sm:w-28 lg:h-10 lg:w-36"
                  animate={{ x: [0, 280, 0] }}
                  transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute right-5 top-[38%] z-10 grid h-8 w-8 place-items-center rounded-full bg-yellow-300 text-xs font-black text-amber-800 shadow-lg sm:h-10 sm:w-10 lg:h-12 lg:w-12"
                  animate={{ y: [0, -18, 0], rotate: [0, 180, 360], scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  ★
                </motion.div>
                <div className="absolute bottom-0 h-[42%] w-full bg-gradient-to-b from-[#9BEAD7] to-[#57B33F]" />
                <div className="absolute bottom-7 left-1/2 h-12 w-16 -translate-x-1/2 rounded-[100%] bg-green-500 shadow-xl sm:bottom-10 sm:h-16 sm:w-20 lg:bottom-12 lg:h-20 lg:w-28" />
                <div className="absolute bottom-16 left-[42%] h-28 w-5 rotate-[28deg] rounded-full bg-amber-800 sm:bottom-22 sm:h-36 sm:w-7 lg:bottom-28 lg:h-48 lg:w-8" />
                <motion.div
                  className="absolute left-[27%] top-[16%] h-24 w-32 rounded-[60%] bg-lime-500 shadow-lg sm:h-28 sm:w-40 lg:h-36 lg:w-48"
                  animate={{ rotate: [-2, 3, -2], scale: [1, 1.03, 1] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute left-[43%] top-[22%] h-24 w-32 rounded-[60%] bg-lime-600 shadow-lg sm:h-28 sm:w-40 lg:h-36 lg:w-48"
                  animate={{ rotate: [3, -3, 3], scale: [1, 1.04, 1] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,.85),transparent_35%)] sm:h-28 lg:h-32" />
              </div>
            </motion.div>

















            {["🪷", "🧩", "🔤", "🍬", "✏️", "🔳"].map((floatingIcon, index) => (
              
              <motion.div
                key={floatingIcon}
                animate={{ y: [0, -12, 0], rotate: [0, 6, -4, 0] }}
                transition={{ duration: 3.8 + index * 0.2, repeat: Infinity }}
                className={`absolute grid h-14 w-14 place-items-center rounded-xl text-3xl shadow-2xl sm:h-20 sm:w-20 sm:rounded-2xl sm:text-4xl lg:h-24 lg:w-24 lg:text-5xl ${
                  index % 2 ? "bg-purple-700" : "bg-blue-700"
                }`}
                style={{ left: `${4 + (index % 3) * 31}%`, top: `${14 + index * 11}%` }}
              >
                {floatingIcon}
              </motion.div>
            ))}
          </motion.div>


























          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="order-1 pt-8 text-center lg:order-2 lg:pt-0 lg:text-left"
          >
            <div className="mb-7 flex justify-center sm:mb-10 lg:mb-12 lg:justify-start">
              <Logo />
            </div>
            <h1 className="mx-auto flex max-w-[760px] flex-wrap justify-center gap-x-3 gap-y-2 text-[32px] font-black leading-tight sm:text-[42px] md:text-[48px] lg:mx-0 lg:justify-start lg:text-[50px] xl:text-[56px]">
              {heroWords.map((word, index) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 30, rotateX: 55 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.65, delay: 0.25 + index * 0.12, ease: "easeOut" }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <motion.a
              href="#games"
              className="mt-8 inline-grid h-16 w-16 place-items-center rounded-full border-2 border-[#047B58] text-[#047B58] transition hover:bg-[#047B58] hover:text-white sm:mt-11 sm:h-20 sm:w-20 lg:mt-14 lg:h-24 lg:w-24"
              animate={{ y: [0, 10, 0], boxShadow: ["0 0 0 rgba(4,123,88,0)", "0 0 34px rgba(4,123,88,0.35)", "0 0 0 rgba(4,123,88,0)"] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
            >
              <ArrowDown className="h-9 w-9 sm:h-11 sm:w-11 lg:h-14 lg:w-14" strokeWidth={4} />
            </motion.a>
          </motion.div>
        </div>
      </section>

      <section
        id="games"
        className="relative overflow-hidden bg-gradient-to-b from-[#FAFFF2] to-[#CFF47C] px-4 pb-16 pt-10 sm:px-7 sm:pb-20 md:px-10 lg:pb-24 lg:pt-16"
      >
        <h2 className="text-center text-[42px] font-black tracking-tight sm:text-[54px] md:text-[64px] lg:text-[74px]">
          Our GAMES
        </h2>

        <div className="mx-auto mt-10 grid max-w-[1200px] grid-cols-2 gap-x-3 gap-y-8 text-center sm:mt-14 md:grid-cols-4 lg:mt-20">
          {stats.map((stat, index) => {
            const borderClass = index % 2 !== 0 ? "border-l border-[#047B58]/50" : "";
            const desktopBorderClass = index !== 0 ? "md:border-l md:border-[#047B58]/50" : "md:border-l-0";
            return (
              <div key={stat.label} className={`px-3 sm:px-5 lg:px-8 ${borderClass} ${desktopBorderClass}`}>
                <p className="text-[36px] font-black leading-none text-[#047B58] sm:text-[44px] md:text-[50px] lg:text-[68px]">
                  {stat.value}
                </p>
                <p className="mt-3 text-sm font-bold sm:text-base md:mt-5 lg:mt-8 lg:text-lg">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        <div className="relative left-1/2 mt-14 w-screen -translate-x-1/2 overflow-hidden pb-5 sm:mt-16 lg:mt-24">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-[#CFF47C] to-transparent sm:w-24" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-[#CFF47C] to-transparent sm:w-24" />

          <div
            ref={sliderRef}
            onPointerDown={handleSliderPointerDown}
            onPointerMove={handleSliderPointerMove}
            onPointerUp={stopSliderDrag}
            onPointerLeave={stopSliderDrag}
            onPointerCancel={stopSliderDrag}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            className="flex cursor-grab select-none gap-5 overflow-x-auto px-5 pb-5 active:cursor-grabbing [&::-webkit-scrollbar]:hidden sm:gap-7 sm:px-7 lg:gap-9 lg:px-9"
          >
            {scrollingGames.map((game, index) => (
              <motion.div
                key={`${game.name}-${index}`}
                whileHover={{ y: -10, scale: 1.02 }}
                className="w-[270px] shrink-0 overflow-hidden rounded-[28px] bg-white shadow-[0_16px_34px_rgba(0,0,0,.15)] sm:w-[320px] sm:rounded-[34px] lg:w-[360px]"
              >
             
             
             <div
  className={`relative h-[220px] overflow-hidden bg-gradient-to-br ${game.bg} sm:h-[285px] lg:h-[330px]`}
>
  <motion.div
    animate={{ scale: [1, 1.04, 1] }}
    transition={{ duration: 2.8, repeat: Infinity }}
    className="relative h-full w-full"
  >
    <Image
      src={game.image}
      alt={`${game.name} game image`}
      fill
      sizes="(max-width: 640px) 270px, (max-width: 1024px) 320px, 360px"
      priority={index < 4}
      className="object-cover"
      draggable={false}
    />
  </motion.div>
</div>
              
              
              
              
              
                <div className="px-5 py-4 text-xl font-black sm:px-7 sm:py-5 sm:text-[24px] lg:text-[26px]">
                  {game.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center sm:mt-16 lg:mt-20">
          <a
  href="/games"
  className="rounded-full bg-[#047B58] px-10 py-4 text-lg font-black text-white shadow-xl transition hover:scale-[1.03] sm:px-14 sm:py-5 sm:text-xl lg:px-16 lg:text-2xl"
>
  All Games
</a>
        </div>
      </section>

      <section id="about-us" className="bg-[#CFF47C] px-4 pb-16 pt-20 sm:px-7 sm:pb-24 sm:pt-28 md:px-10 lg:pb-32 lg:pt-40 xl:pt-56">
        <h2 className="text-center text-[42px] font-black tracking-tight sm:text-[54px] md:text-[64px] lg:text-[74px]">
          ABOUT US
        </h2>

        <div className="mx-auto mt-10 grid max-w-[1300px] items-center gap-10 sm:mt-14 lg:mt-20 lg:grid-cols-2 lg:gap-16">
          <div className="text-center text-lg font-bold leading-[1.55] sm:text-xl md:text-2xl lg:text-left lg:text-[28px] xl:text-[30px]">
            <p>
              CANDLE GAMES is a global casual game developer and publisher. Driven by our vision of iterating games toward greatness, we are dedicated to creating evergreen games for everyone.
            </p>
            <p className="mt-7 sm:mt-10 lg:mt-12">
              Toward this goal, we focus on delivering high-quality and classic products, user-oriented and inclusive promotions, and enthusiastic and targeted operations.
            </p>
           <a
  href="/about"
  className="mt-8 inline-block rounded-full bg-[#047B58] px-10 py-4 text-base font-black text-white transition hover:scale-[1.03] sm:px-12 sm:py-5 sm:text-lg lg:px-14 lg:text-xl"
>
  Learn More
</a>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[260px] overflow-hidden rounded-[24px] bg-gradient-to-br from-[#33C3FF] to-[#CFF47C] shadow-2xl sm:h-[340px] sm:rounded-[28px] lg:h-[410px]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,.75),transparent_22%)]" />
            <div className="absolute bottom-0 h-20 w-full bg-green-500 sm:h-28 lg:h-32" />
            <div className="absolute left-[42%] top-[22%] text-[100px] sm:text-[140px] lg:text-[180px]">🌰</div>
            <div className="absolute left-[5%] top-[24%] text-[58px] sm:text-[82px] lg:text-[105px]">📱</div>
            <div className="absolute right-[5%] bottom-[12%] text-[70px] sm:text-[96px] lg:text-[125px]">🎮</div>
            <div className="absolute right-[16%] top-[9%] text-[46px] sm:text-[64px] lg:text-[80px]">⭐</div>
            <div className="absolute left-[10%] bottom-[2%] text-[44px] sm:text-[58px] lg:text-[72px]">🧑‍🚀</div>
            <div className="absolute left-[32%] bottom-[2%] text-[44px] sm:text-[58px] lg:text-[72px]">😊</div>
          </motion.div>
        </div>
      </section>

      <section id="publishing" className="relative overflow-hidden bg-gradient-to-b from-[#F5FFF0] to-[#DFF8C9] px-4 pb-14 pt-12 text-[#121A1A] sm:px-7 sm:pb-20 sm:pt-20 md:px-10 lg:pb-28 lg:pt-28">
        <div className="pointer-events-none absolute -left-28 top-10 h-64 w-64 rounded-full bg-[#82EFEA]/45 blur-3xl sm:h-72 sm:w-72" />
        <div className="pointer-events-none absolute -right-28 bottom-10 h-72 w-72 rounded-full bg-[#CFF47C]/70 blur-3xl sm:h-80 sm:w-80" />

        <div className="relative mx-auto max-w-[1360px]">
          <div className="mx-auto max-w-[1040px] text-center">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-[#047B58] sm:mb-4 sm:text-sm sm:tracking-[0.28em]">
              Build Your Game With Us
            </p>
            <h2 className="mx-auto max-w-[760px] text-[34px] font-black leading-[1.08] tracking-tight sm:text-[52px] md:text-[68px] lg:max-w-none lg:text-[82px]">
              Do you want to develop a game?
            </h2>
            <p className="mx-auto mt-4 max-w-[860px] text-[15px] font-bold leading-7 text-black/60 sm:mt-6 sm:text-xl sm:leading-relaxed lg:text-2xl">
              You may have just an idea, a reference game, or a half-built project. We help you turn it into a polished mobile game that users can actually play, enjoy, and remember.
            </p>
          </div>

          <div className="mt-8 grid items-stretch gap-4 sm:mt-10 sm:gap-6 lg:mt-14 lg:grid-cols-[1fr_0.78fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-[26px] bg-[#047B58] p-5 text-center text-white shadow-2xl sm:rounded-[34px] sm:p-8 md:p-10 lg:p-12 lg:text-left"
            >
              <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-black sm:gap-3 sm:px-5 sm:py-3 sm:text-base">
                <Rocket className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                <span>From idea to launch</span>
              </div>
              <h3 className="mt-6 text-[26px] font-black leading-tight sm:mt-8 sm:text-[38px] md:text-[44px] lg:text-[52px]">
                Share your game idea. We will handle the development.
              </h3>
              <p className="mt-4 text-[15px] font-semibold leading-7 text-white/78 sm:mt-6 sm:max-w-[760px] sm:text-lg sm:leading-relaxed md:text-xl">
                Casual game, hypercasual game, puzzle game, board game, multiplayer game, or a complete game hub — we can plan, design, develop, polish, and prepare it for Play Store and App Store.
              </p>
              <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:flex">
                <a
                  href="#contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-black text-[#047B58] transition hover:scale-[1.03] sm:px-7 sm:py-4 sm:text-base lg:px-8 lg:text-lg"
                >
                  Discuss My Game Idea
                </a>
                <a
                  href="#games"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/35 px-5 py-3 text-sm font-black text-white transition hover:bg-white/10 sm:px-7 sm:py-4 sm:text-base lg:px-8 lg:text-lg"
                >
                  See Our Work
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="rounded-[26px] bg-white p-5 shadow-[0_16px_34px_rgba(0,0,0,.12)] sm:rounded-[34px] sm:p-8 md:p-10"
            >
              <p className="text-center text-xs font-black uppercase tracking-[0.2em] text-[#047B58] sm:text-left sm:text-sm sm:tracking-[0.24em]">Perfect for</p>
              <div className="mt-5 grid gap-3 sm:mt-7 sm:gap-4">
                {[
                  "Founders who want to launch a mobile game",
                  "Businesses looking for branded games",
                  "Studios needing Unity development support",
                  "Creators with a game reference but no tech team",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-[18px] bg-[#E7FFD7] p-3.5 sm:gap-4 sm:rounded-[22px] sm:p-4">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#047B58] text-xs font-black text-white sm:mt-1 sm:h-7 sm:w-7 sm:text-sm">✓</span>
                    <p className="text-sm font-black leading-relaxed sm:text-base md:text-lg">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="mt-5 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:mt-10 lg:grid-cols-4 lg:gap-7">
            {developmentServices.map((service) => {
              const IconComponent = service.Icon;
              return (
                <motion.div
                  key={service.title}
                  whileHover={{ y: -8 }}
                  className="rounded-[24px] bg-white p-5 text-center shadow-[0_16px_34px_rgba(0,0,0,.12)] sm:rounded-[30px] sm:p-7 sm:text-left lg:p-8"
                >
                  <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-[20px] bg-[#E7FFD7] sm:mx-0 sm:mb-7 sm:h-20 sm:w-20 sm:rounded-[24px] lg:h-24 lg:w-24">
                    <IconComponent className="h-14 w-14 text-[#047B58] sm:h-16 sm:w-16 lg:h-20 lg:w-20" />
                  </div>
                  <h3 className="text-lg font-black leading-tight sm:text-xl lg:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm font-semibold leading-6 text-black/55 sm:mt-4 sm:text-base sm:leading-relaxed">
                    {service.text}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-7 rounded-[26px] bg-[#28263A] p-5 text-center text-white shadow-2xl sm:mt-10 sm:rounded-[34px] sm:p-8 lg:p-10">
            <h3 className="text-[24px] font-black leading-tight sm:text-3xl lg:text-[38px]">
              Have a game in mind? Let’s make it real.
            </h3>
            <p className="mx-auto mt-3 max-w-[780px] text-sm font-semibold leading-6 text-white/60 sm:mt-4 sm:text-lg sm:leading-relaxed">
              Send us your idea or reference link. We will help you understand features, cost, timeline, and the best roadmap for development.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#CFF47C] px-7 py-3 text-sm font-black text-[#121A1A] transition hover:scale-[1.03] sm:mt-7 sm:px-12 sm:py-4 sm:text-lg"
            >
              Start a Conversation
            </a>
          </div>
        </div>
      </section>

      <section id="case-studies" className="bg-[#CFF47C] px-4 py-16 sm:px-7 sm:py-20 md:px-10 lg:py-28">
        <div className="mx-auto max-w-[1360px]">
          <div className="mx-auto max-w-[920px] text-center">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-[#047B58] sm:text-sm sm:tracking-[0.28em]">
              Case Studies
            </p>
            <h2 className="text-[38px] font-black leading-tight tracking-tight sm:text-[54px] md:text-[68px] lg:text-[76px]">
              Games we can build for clients
            </h2>
            <p className="mx-auto mt-4 max-w-[760px] text-[15px] font-bold leading-7 text-black/60 sm:mt-6 sm:text-xl sm:leading-relaxed lg:text-2xl">
              Here are some example project styles we can create — from casual board games to sports games and hypercasual runners.
            </p>
          </div>

          <div className="-mx-4 mt-10 flex gap-5 overflow-x-auto px-4 pb-5 sm:-mx-7 sm:mt-14 sm:px-7 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0">
            {caseStudies.map((study, index) => (
              <motion.article
                key={study.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -10 }}
                className="w-[82vw] shrink-0 overflow-hidden rounded-[28px] bg-white shadow-[0_18px_40px_rgba(0,0,0,.14)] sm:w-[390px] lg:w-auto lg:rounded-[32px]"
              >
                <div className={`relative grid h-[190px] place-items-center overflow-hidden bg-gradient-to-br ${study.bg} sm:h-[230px] lg:h-[285px]`}>
                  <div className="absolute left-5 top-5 rounded-full bg-white/80 px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-[#047B58] shadow-lg">
                    {study.category}
                  </div>
                  <motion.div
                    animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
                    transition={{ duration: 3.2, repeat: Infinity }}
                    className="text-[86px] sm:text-[105px] lg:text-[130px]"
                  >
                    {study.icon}
                  </motion.div>
                </div>

                <div className="p-5 sm:p-6 lg:p-8">
                  <h3 className="text-xl font-black leading-tight sm:text-2xl lg:text-3xl">
                    {study.title}
                  </h3>
                  <p className="mt-3 text-sm font-semibold leading-6 text-black/58 sm:text-base sm:leading-7">
                    {study.result}
                  </p>

                  <div className="mt-5 grid gap-2.5 sm:mt-6 sm:gap-3">
                    {study.points.map((point) => (
                      <div key={point} className="flex items-center gap-3 rounded-2xl bg-[#E7FFD7] px-4 py-3">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#047B58] text-xs font-black text-white">✓</span>
                        <p className="text-sm font-black text-[#121A1A] sm:text-base">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 rounded-[32px] bg-white p-6 text-center shadow-[0_18px_40px_rgba(0,0,0,.12)] sm:p-8 lg:p-10">
            <h3 className="text-2xl font-black leading-tight sm:text-3xl lg:text-[38px]">
              Want your game to be our next case study?
            </h3>
            <p className="mx-auto mt-4 max-w-[760px] text-sm font-semibold leading-6 text-black/55 sm:text-lg sm:leading-relaxed">
              Send your reference game or idea. We will suggest the best gameplay scope, art direction, and development plan.
            </p>
            <a
              href="#contact"
              className="mt-7 inline-flex rounded-full bg-[#047B58] px-8 py-4 text-sm font-black text-white transition hover:scale-[1.03] sm:px-12 sm:text-lg"
            >
              Plan My Game
            </a>
          </div>
        </div>
      </section>

      <section id="support" className="bg-[#F5FFF0] px-4 py-16 sm:px-7 sm:py-20 md:px-10 lg:py-28">
        <h2 className="text-center text-[42px] font-black tracking-tight sm:text-[54px] md:text-[64px]">
          SUPPORT
        </h2>
        <p className="mx-auto mt-5 max-w-[780px] text-center text-base font-bold leading-relaxed text-black/60 sm:mt-7 sm:text-xl lg:mt-8 lg:text-2xl">
          Need help with our games or publishing program? Our team is ready to support players and developers.
        </p>
        <div className="mx-auto mt-8 flex max-w-[760px] flex-col items-center justify-center gap-4 rounded-[24px] bg-white p-6 text-center shadow-xl sm:mt-10 sm:flex-row sm:rounded-[28px] sm:p-8 lg:mt-12">
          <Mail className="h-9 w-9 shrink-0 text-[#047B58] sm:h-10 sm:w-10" />
          <span className="break-all text-lg font-black sm:text-xl lg:text-2xl">
            support@candlegames.com
          </span>
        </div>
      </section>

      <section id="contact" className="bg-[#CFF47C] px-4 py-16 sm:px-7 sm:py-20 md:px-10 lg:py-28">
        <h2 className="text-center text-[42px] font-black tracking-tight sm:text-[54px] md:text-[64px]">
          CONTACT
        </h2>
        <div className="mx-auto mt-8 grid max-w-[900px] gap-4 rounded-[26px] bg-white p-5 shadow-2xl sm:mt-10 sm:gap-5 sm:rounded-[34px] sm:p-8 lg:mt-12">
          <input
            className="rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-base font-bold outline-none transition focus:border-[#047B58] sm:px-6 sm:py-5 sm:text-xl"
            placeholder="Your name"
          />
          <input
            className="rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-base font-bold outline-none transition focus:border-[#047B58] sm:px-6 sm:py-5 sm:text-xl"
            placeholder="Email"
          />
          <textarea
            className="min-h-36 rounded-2xl border border-black/10 bg-gray-50 px-5 py-4 text-base font-bold outline-none transition focus:border-[#047B58] sm:min-h-40 sm:px-6 sm:py-5 sm:text-xl"
            placeholder="Message"
          />
          <button className="rounded-full bg-[#047B58] px-8 py-4 text-base font-black text-white transition hover:scale-[1.02] sm:px-10 sm:py-5 sm:text-xl">
            Send Message
          </button>
        </div>
      </section>



<footer className="bg-[#28263A] px-4 py-12 text-white sm:px-7 md:px-10 lg:py-16">
  <div className="mx-auto max-w-[1360px]">
    <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
      <div>
        <Logo light />

        <p className="mt-5 max-w-[420px] text-sm font-semibold leading-7 text-white/55 sm:text-base">
          Candle Games creates playful mobile games and helps clients turn game ideas into polished, launch-ready products.
        </p>

        <div className="mt-6 flex gap-3">
          {[
            {
              label: "in",
              name: "LinkedIn",
              url: "https://in.linkedin.com/company/candle-software",
            },
            {
              label: "ig",
              name: "Instagram",
              url: "https://www.instagram.com/candle.softwares/",
            },
            {
              label: "yt",
              name: "YouTube",
              url: "https://www.youtube.com/@candlegamess",
            },
          ].map((item) => (
            <a
              key={item.name}
              href={item.url}
              target={item.url !== "#home" ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={item.name}
              title={item.name}
              className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-sm font-black uppercase text-white transition hover:bg-[#047B58]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <div>



              
  <h3 className="text-lg font-black">Company</h3>

  <div className="mt-5 grid gap-3 text-sm font-bold text-white/60 sm:text-base">
    <a href="/games" className="transition hover:text-white">
      Games
    </a>

    <a href="/about" className="transition hover:text-white">
      About Us
    </a>

    <a href="/game-development" className="transition hover:text-white">
      Game Development
    </a>

    <a href="/case-studies" className="transition hover:text-white">
      Case Studies
    </a>

    <a href="/support" className="transition hover:text-white">
      Support
    </a>

    <a href="/contact" className="transition hover:text-white">
      Contact
    </a>
  </div>
</div>

            <div>
              <h3 className="text-lg font-black">Services</h3>
              <div className="mt-5 grid gap-3 text-sm font-bold text-white/60 sm:text-base">
                <a href="#publishing" className="transition hover:text-white">Unity Game Development</a>
                <a href="#publishing" className="transition hover:text-white">Mobile Games</a>
                <a href="#publishing" className="transition hover:text-white">Game UI/UX</a>
                <a href="#publishing" className="transition hover:text-white">Backend & Live Ops</a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-black">Let’s talk</h3>
              <p className="mt-5 text-sm font-semibold leading-7 text-white/55 sm:text-base">
                Have a game idea or need a development team? Send us your reference and project details.
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex rounded-full bg-[#CFF47C] px-7 py-3 text-sm font-black text-[#121A1A] transition hover:scale-[1.03] sm:text-base"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-7 text-center text-sm font-bold text-white/45 sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <p>© 2026 Candle Games. All rights reserved.</p>
            <div className="flex justify-center gap-5">
              <a href="#home" className="transition hover:text-white">Privacy Policy</a>
              <a href="#home" className="transition hover:text-white">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
