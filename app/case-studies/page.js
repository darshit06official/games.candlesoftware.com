"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  TrendingUp,
  Users,
  Download,
  Star,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Target,
  Layers,
  Rocket,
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

const caseStudies = [
  {
    title: "Skillzone",
    slug: "skillzone",
    category: "Multi Game App",
    image: "/games/skillzone.webp",
    bg: "from-[#064E3B] via-[#10B981] to-[#D1FAE5]",
    result: "Multi-Game",
    metric: "Game Hub Experience",
    description:
      "Skillzone is a casual multi-game platform designed to bring popular board, card, and skill-based games together in one clean mobile app experience.",
    points: [
      "Multiple casual games in one app",
      "Simple game selection flow",
      "Scalable structure for more games",
    ],
  },
  {
    title: "Grow Man",
    slug: "grow-man",
    category: "Casual Game",
    image: "/games/growman.webp",
    bg: "from-[#D9F99D] via-[#ECFCCB] to-[#FFFFFF]",
    result: "Casual Loop",
    metric: "Simple Addictive Gameplay",
    description:
      "Grow Man is a lightweight casual game focused on simple interactions, satisfying progression, clean visuals, and quick mobile gameplay sessions.",
    points: [
      "Easy one-hand gameplay",
      "Satisfying growth mechanic",
      "Fast casual sessions",
    ],
  },
  {
    title: "Candle Mart",
    slug: "candle-mart",
    category: "Simulation Game",
    image: "/games/candlemart.webp",
    bg: "from-[#111827] via-[#C084FC] to-[#FCE7F3]",
    result: "Simulation",
    metric: "Management Game Flow",
    description:
      "Candle Mart is a casual mart-style simulation game with simple management, progression, rewards, and a clean mobile-first UI experience.",
    points: [
      "Casual mart simulation gameplay",
      "Simple management loop",
      "Progression and rewards system",
    ],
  },
  {
    title: "Hero Kingdom",
    slug: "hero-kingdom",
    category: "Adventure Game",
    image: "/games/herokingdom.webp",
    bg: "from-[#FDE68A] via-[#FDBA74] to-[#FFF7ED]",
    result: "Adventure",
    metric: "Kingdom Style Gameplay",
    description:
      "Hero Kingdom is a colorful casual adventure game where players explore kingdoms, complete challenges, and enjoy reward-based progression.",
    points: [
      "Colorful kingdom-style gameplay",
      "Casual adventure progression",
      "Smooth UI and clean game flow",
    ],
  },
];

const stats = [
  { label: "Real Games Featured", value: "4", Icon: TrendingUp },
  { label: "Game Categories", value: "4+", Icon: Users },
  { label: "Launch Assets", value: "50+", Icon: Download },
  { label: "Polish Score", value: "9/10", Icon: Star },
];

const process = [
  "Understand the reference game and business goal",
  "Create gameplay scope and feature roadmap",
  "Design UI, art direction, and monetization flow",
  "Develop, test, polish, and prepare launch assets",
];

const floatingGames = [
  { name: "Hero Kingdom", image: "/games/herokingdom.webp" },
  { name: "Grow Man", image: "/games/growman.webp" },
  { name: "Pocket Pool Master", image: "/games/pocketpoolmaster.webp" },
  { name: "Running Beast", image: "/games/runningbeast.webp" },
  { name: "Skillzone", image: "/games/skillzone.webp" },
  { name: "Candle Mart", image: "/games/candlemart.webp" },
  { name: "Ludo House", image: "/games/ludohouse.webp" },
  { name: "Carrom House", image: "/games/carromhouse.webp" },
];

const heroIconPositions = [
  { left: "4%", top: "4%", size: "h-16 w-16 sm:h-20 sm:w-20", rotate: "-8deg" },
  { left: "40%", top: "0%", size: "h-14 w-14 sm:h-16 sm:w-16", rotate: "6deg" },
  { left: "72%", top: "8%", size: "h-24 w-24 sm:h-32 sm:w-32", rotate: "5deg" },
  { left: "12%", top: "34%", size: "h-16 w-16 sm:h-20 sm:w-20", rotate: "-6deg" },
  { left: "48%", top: "30%", size: "h-28 w-28 sm:h-40 sm:w-40", rotate: "-2deg" },
  { left: "78%", top: "48%", size: "h-20 w-20 sm:h-28 sm:w-28", rotate: "7deg" },
  { left: "26%", top: "66%", size: "h-14 w-14 sm:h-20 sm:w-20", rotate: "5deg" },
  { left: "60%", top: "74%", size: "h-16 w-16 sm:h-24 sm:w-24", rotate: "-5deg" },
];

const scrollStory = [
  {
    label: "01 / Discover",
    title: "We study your reference game",
    text: "First we understand the target audience, gameplay loop, market fit, and what makes the reference game successful.",
    Icon: Target,
  },
  {
    label: "02 / Design",
    title: "We shape the product experience",
    text: "Then we create the game flow, UI direction, reward systems, screens, level logic, and monetization plan.",
    Icon: Layers,
  },
  {
    label: "03 / Build",
    title: "We develop and polish the game",
    text: "Finally we build, test, optimize, polish, prepare launch assets, and turn the project into a case study.",
    Icon: Rocket,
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
        <span className="absolute -right-1 top-0.5 h-2.5 w-2.5 rounded-full bg-[#FDE68A] sm:top-1 sm:h-3 sm:w-3" />
      </div>

      <span className="text-[25px] leading-none sm:text-[30px] lg:text-[34px]">
        Candle Games
      </span>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 h-[64px] bg-white/80 shadow-[0_2px_18px_rgba(0,0,0,0.06)] backdrop-blur-md sm:h-[76px]">
      <div className="mx-auto grid h-full max-w-[1780px] grid-cols-[auto_auto] items-center px-4 sm:px-7 md:px-10 lg:grid-cols-[1fr_auto_1fr] xl:px-16">
        <a href="/" aria-label="Candle home">
          <Logo />
        </a>

        <nav className="hidden items-center justify-center gap-7 text-base font-bold text-[#121A1A] lg:flex xl:gap-10 xl:text-lg">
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
          className="grid h-10 w-10 place-items-center justify-self-end rounded-xl border border-black/10 bg-white lg:hidden"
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
              className="block rounded-2xl px-4 py-3 text-base font-black hover:bg-[#D9F99D]"
            >
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}

function GameImageCard({ game, className = "" }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={game.image}
        alt={`${game.name || game.title} game`}
        fill
        sizes="(max-width: 640px) 120px, 180px"
        className="object-cover"
        draggable={false}
      />
    </div>
  );
}

function ScrollStorySection() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const cardX = useTransform(scrollYProgress, [0, 0.5, 1], [0, 240, 520]);
  const cardY = useTransform(scrollYProgress, [0, 0.5, 1], [0, 130, 260]);
  const cardRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-6, 4, -3]);
  const cardScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.9, 0.78]);
  const pathWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const glowOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.25, 0.75, 0.35]
  );

  return (
    <section ref={sectionRef} className="relative bg-[#F0FDFA] lg:h-[300vh]">
      <div className="sticky top-0 hidden h-screen overflow-hidden lg:block">
        <motion.div
          style={{ opacity: glowOpacity }}
          className="absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A7F3D0] blur-3xl"
        />

        <div className="absolute inset-0 mx-auto grid max-w-[1360px] grid-cols-[0.9fr_1.1fr] items-center px-10">
          <div className="relative h-[620px]">
            <div className="absolute left-12 top-1/2 h-1 w-[520px] -translate-y-1/2 rounded-full bg-white shadow-inner">
              <motion.div
                style={{ width: pathWidth }}
                className="h-full rounded-full bg-[#047B58]"
              />
            </div>

            {scrollStory.map((item, index) => {
              const StepIcon = item.Icon;

              return (
                <motion.div
                  key={item.label}
                  className="absolute grid h-20 w-20 place-items-center rounded-3xl bg-white shadow-2xl"
                  style={{
                    left: `${index * 180 + 30}px`,
                    top: `${250 + index * 70}px`,
                  }}
                  animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
                  transition={{
                    duration: 3 + index * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <StepIcon className="h-10 w-10 text-[#047B58]" />
                </motion.div>
              );
            })}

            <motion.div
              style={{
                x: cardX,
                y: cardY,
                rotate: cardRotate,
                scale: cardScale,
              }}
              className="absolute left-0 top-20 z-10 w-[280px] overflow-hidden rounded-[34px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.22)]"
            >
              <div className="relative h-[250px] bg-gradient-to-br from-[#BFF2FF] via-[#A7F3D0] to-[#FDE68A] p-8">
                <GameImageCard
                  game={caseStudies[0]}
                  className="mx-auto h-[170px] w-[170px] rounded-[34px] shadow-2xl"
                />
              </div>

              <div className="p-6">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#047B58]">
                  Live Case Study
                </p>
                <h3 className="mt-3 text-2xl font-black leading-tight">
                  From idea to launch
                </h3>
              </div>
            </motion.div>
          </div>

          <div className="relative h-[620px]">
            {scrollStory.map((item, index) => {
              const start = index / scrollStory.length;
              const mid = Math.min(start + 0.13, 1);
              const end = Math.min(start + 0.34, 1);
              const opacity = useTransform(
                scrollYProgress,
                [start, mid, end],
                [0, 1, index === scrollStory.length - 1 ? 1 : 0]
              );
              const y = useTransform(scrollYProgress, [start, mid, end], [
                80,
                0,
                -80,
              ]);

              return (
                <motion.div
                  key={item.title}
                  style={{ opacity, y }}
                  className="absolute left-0 top-[18%] max-w-[720px]"
                >
                  <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-[#047B58]">
                    {item.label}
                  </p>
                  <h2 className="text-[62px] font-black leading-[1.04] text-[#082F49]">
                    {item.title}
                  </h2>
                  <p className="mt-7 text-2xl font-bold leading-10 text-[#0B2545]/65">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="px-4 py-16 sm:px-7 md:px-10 lg:hidden">
        <div className="mx-auto max-w-[900px] text-center">
          <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-[#047B58]">
            Scroll Story
          </p>
          <h2 className="text-[38px] font-black leading-tight text-[#082F49] sm:text-[54px]">
            From reference game to case study
          </h2>
        </div>

        <div className="mx-auto mt-10 grid max-w-[760px] gap-5">
          {scrollStory.map((item) => (
            <div key={item.title} className="rounded-[28px] bg-white p-6 shadow-xl">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#047B58]">
                {item.label}
              </p>
              <h3 className="mt-3 text-2xl font-black text-[#082F49]">
                {item.title}
              </h3>
              <p className="mt-3 text-base font-semibold leading-7 text-black/60">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-[#F0FDFA] text-[#121A1A]">
      <Header />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#BFF2FF] via-[#A7F3D0] to-[#D9F99D] px-4 pb-20 pt-32 sm:px-7 md:px-10 lg:pb-28 lg:pt-40">
        <div className="absolute -left-28 top-16 h-80 w-80 rounded-full bg-white/45 blur-3xl" />
        <div className="absolute -right-28 bottom-8 h-96 w-96 rounded-full bg-[#FDE68A]/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1360px] items-center gap-10 lg:grid-cols-[1fr_0.75fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-20 text-center lg:text-left"
          >
            <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-[#047B58]">
              Case Studies
            </p>

            <h1 className="text-[44px] font-black leading-[1.05] tracking-tight text-[#082F49] sm:text-[66px] lg:text-[86px]">
              Real projects. Real game results.
            </h1>

            <p className="mx-auto mt-6 max-w-[820px] text-base font-bold leading-8 text-[#0B2545]/70 sm:text-xl lg:mx-0 lg:text-2xl">
              Explore real Candle Games projects, development direction, polish improvements,
              and launch-ready work we can deliver for clients.
            </p>

            <motion.a
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#047B58] px-8 py-4 text-base font-black text-white shadow-xl transition hover:scale-[1.03] sm:text-lg"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
            >
              Start Your Project
              <ArrowRight className="h-5 w-5" />
            </motion.a>
          </motion.div>

         <motion.div
  initial={{ opacity: 0, scale: 0.88, rotate: -4 }}
  animate={{ opacity: 1, scale: 1, rotate: 0 }}
  transition={{ duration: 0.8, delay: 0.15 }}
  className="relative z-10 mx-auto hidden h-[420px] w-full max-w-[560px] sm:h-[470px] lg:block lg:h-[500px]"
>
            {floatingGames.map((game, index) => {
              const position = heroIconPositions[index];

              return (
                <motion.div
                  key={`${game.name}-${index}`}
                  animate={{
                    y: [0, index % 2 === 0 ? -14 : 14, 0],
                    rotate: [
                      position.rotate,
                      index % 2 === 0 ? "6deg" : "-6deg",
                      position.rotate,
                    ],
                    scale: [1, 1.06, 1],
                  }}
                  transition={{
                    duration: 4 + index * 0.25,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`absolute overflow-hidden rounded-[24px] bg-white/55 shadow-2xl ring-4 ring-white/35 backdrop-blur-md ${position.size}`}
                  style={{
                    left: position.left,
                    top: position.top,
                  }}
                >
                  <Image
                    src={game.image}
                    alt={`${game.name} icon`}
                    fill
                    sizes="(max-width: 640px) 80px, 160px"
                    className="object-cover"
                    draggable={false}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="bg-[#F0FDFA] px-4 py-14 sm:px-7 md:px-10 lg:py-20">
        <div className="mx-auto grid max-w-[1360px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.Icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="rounded-[28px] bg-white p-6 text-center shadow-[0_14px_34px_rgba(0,0,0,0.12)]"
              >
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#D9F99D]">
                  <Icon className="h-8 w-8 text-[#047B58]" />
                </div>

                <p className="mt-5 text-[34px] font-black text-[#047B58]">
                  {stat.value}
                </p>

                <p className="mt-2 text-sm font-black text-black/55">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <ScrollStorySection />

      <section className="bg-[#F0FDFA] px-4 pb-16 sm:px-7 md:px-10 lg:pb-24">
        <div className="mx-auto max-w-[1360px]">
          <div className="mx-auto max-w-[900px] text-center">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-[#047B58]">
              Featured Work
            </p>

            <h2 className="text-[38px] font-black leading-tight text-[#082F49] sm:text-[56px] lg:text-[72px]">
              Real games we have built
            </h2>

            <p className="mx-auto mt-5 max-w-[760px] text-base font-bold leading-7 text-black/55 sm:text-xl">
              These case studies represent different types of games, product goals,
              design challenges, and launch-ready improvements.
            </p>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-2">
            {caseStudies.map((study, index) => (
              <motion.article
                key={study.slug}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                whileHover={{ y: -10, scale: 1.015 }}
                className="overflow-hidden rounded-[34px] bg-white shadow-[0_18px_44px_rgba(0,0,0,0.14)]"
              >
                <div
                  className={`relative grid h-[260px] place-items-center overflow-hidden bg-gradient-to-br ${study.bg} sm:h-[330px]`}
                >
                  <div className="absolute left-5 top-5 z-20 rounded-full bg-white/90 px-5 py-2 text-xs font-black uppercase tracking-[0.14em] text-[#047B58] shadow-lg">
                    {study.category}
                  </div>

                  <div className="absolute right-5 top-5 z-20 rounded-full bg-[#047B58] px-5 py-2 text-sm font-black text-white shadow-lg">
                    {study.result}
                  </div>

                  <motion.div
                    animate={{
                      y: [0, -12, 0],
                      rotate: [-3, 3, -3],
                      scale: [1, 1.04, 1],
                    }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative h-[185px] w-[185px] overflow-hidden rounded-[38px] shadow-2xl sm:h-[230px] sm:w-[230px]"
                  >
                    <Image
                      src={study.image}
                      alt={`${study.title} game`}
                      fill
                      sizes="(max-width: 640px) 185px, 230px"
                      className="object-cover"
                      draggable={false}
                    />
                  </motion.div>

                  <motion.div
                    className="absolute bottom-5 right-5 grid h-14 w-14 place-items-center rounded-2xl bg-white/65 backdrop-blur"
                    animate={{ rotate: [0, 12, -12, 0] }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Sparkles className="h-7 w-7 text-[#047B58]" />
                  </motion.div>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-black leading-tight sm:text-3xl">
                    {study.title}
                  </h3>

                  <p className="mt-2 text-sm font-black uppercase tracking-[0.14em] text-[#047B58]">
                    {study.metric}
                  </p>

                  <p className="mt-5 text-base font-semibold leading-7 text-black/58">
                    {study.description}
                  </p>

                  <div className="mt-6 grid gap-3">
                    {study.points.map((point, pointIndex) => (
                      <div
                        key={`${study.slug}-point-${pointIndex}`}
                        className="flex items-center gap-3 rounded-2xl bg-[#ECFCCB] px-4 py-3"
                      >
                        <CheckCircle className="h-5 w-5 shrink-0 text-[#047B58]" />
                        <p className="text-sm font-black text-[#121A1A] sm:text-base">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>

                  <a
                    href={`/games/${study.slug}`}
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#047B58] px-6 py-4 text-sm font-black text-white transition hover:scale-[1.03] sm:text-base"
                  >
                    View Game Details
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#082F49] via-[#0F766E] to-[#047B58] px-4 py-16 text-white sm:px-7 md:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[0.8fr_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-[#D9F99D]">
              Our Method
            </p>

            <h2 className="text-[38px] font-black leading-tight sm:text-[56px]">
              How we turn game ideas into case studies
            </h2>

            <p className="mt-5 text-base font-semibold leading-8 text-white/70 sm:text-xl">
              Every successful project starts with clear planning, simple gameplay,
              strong polish, and launch-focused execution.
            </p>
          </motion.div>

          <div className="grid gap-4">
            {process.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex items-start gap-4 rounded-[24px] bg-white/10 p-5 ring-1 ring-white/10"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#D9F99D] text-sm font-black text-[#082F49]">
                  {index + 1}
                </span>

                <p className="text-base font-black leading-7 sm:text-lg">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F0FDFA] px-4 py-16 sm:px-7 md:px-10 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-[1000px] rounded-[36px] bg-white p-8 text-center shadow-[0_18px_44px_rgba(0,0,0,0.14)] sm:p-12"
        >
          <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-[#047B58]">
            Your Turn
          </p>

          <h2 className="text-[34px] font-black leading-tight text-[#082F49] sm:text-[52px]">
            Want your game to be our next case study?
          </h2>

          <p className="mx-auto mt-5 max-w-[760px] text-base font-semibold leading-8 text-black/55 sm:text-xl">
            Send your reference game, idea, or existing project. We will suggest
            the best gameplay scope, art direction, timeline, and development roadmap.
          </p>

          <motion.a
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-[#047B58] px-9 py-4 text-base font-black text-white transition sm:text-lg"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
          >
            Plan My Game
          </motion.a>
        </motion.div>
      </section>

      <footer className="bg-[#082F49] px-4 py-10 text-center text-white sm:px-7">
        <div className="mx-auto max-w-[520px]">
          <Logo light />

          <p className="mt-5 text-sm font-semibold leading-7 text-white/65">
            Candle Games creates playful mobile games and helps clients turn ideas
            into polished, launch-ready products.
          </p>
        </div>
      </footer>
    </main>
  );
}