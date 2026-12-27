"use client";

import React, { useRef, useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  HelpCircle,
  Mail,
  MessageCircle,
  Bug,
  CreditCard,
  Gamepad2,
  BookOpen,
  ArrowRight,
  Search,
  ChevronLeft,
  ChevronRight,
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

const supportCards = [
  {
    title: "Game Support",
    text: "Need help with gameplay, bugs, crashes, or game progress?",
    Icon: Gamepad2,
  },
  {
    title: "Technical Issue",
    text: "Facing installation, update, performance, or login problems?",
    Icon: Bug,
  },
  {
    title: "Business Inquiry",
    text: "For partnerships, development work, publishing, or studio collaboration.",
    Icon: MessageCircle,
  },
  {
    title: "Payments",
    text: "Questions about IAP, purchases, subscriptions, or refunds.",
    Icon: CreditCard,
  },
];

const faqs = [
  {
    question: "How can I contact Candle Games support?",
    answer:
      "You can contact us through the support form, email, or contact page. Share your game name, device, issue details, and screenshots if possible.",
  },
  {
    question: "Can Candle Games develop a custom game for my business?",
    answer:
      "Yes. We can help you plan, design, develop, polish, and launch mobile games for Android, iOS, and web-based use cases.",
  },
  {
    question: "Do you provide Unity game development services?",
    answer:
      "Yes. We provide Unity game development, gameplay systems, UI/UX, backend integration, ads, IAP, analytics, and launch support.",
  },
  {
    question: "Can you fix or improve my existing game?",
    answer:
      "Yes. We can review your current game, improve UI, optimize performance, fix bugs, add monetization, and prepare launch assets.",
  },
  {
    question: "How much does game development cost?",
    answer:
      "The cost depends on game type, features, art quality, multiplayer needs, backend, platforms, and timeline. Share your reference game for a better estimate.",
  },
  {
    question: "Do you help with Play Store and App Store publishing?",
    answer:
      "Yes. We can help with store assets, screenshots, descriptions, compliance fixes, ads/IAP setup, and launch preparation.",
  },
];

const blogs = [
  {
    title: "How to Prepare Your Game Idea Before Development",
    category: "Game Planning",
    date: "April 2026",
    icon: "🧠",
    bg: "from-sky-300 to-cyan-100",
  },
  {
    title: "Common Reasons Mobile Games Fail After Launch",
    category: "Game Business",
    date: "March 2026",
    icon: "📉",
    bg: "from-blue-300 to-indigo-100",
  },
  {
    title: "Unity Game Development Checklist for Startups",
    category: "Development",
    date: "February 2026",
    icon: "🎮",
    bg: "from-emerald-300 to-teal-100",
  },
  {
    title: "How to Choose the Right Monetization for Your Game",
    category: "Monetization",
    date: "January 2026",
    icon: "💰",
    bg: "from-amber-300 to-yellow-100",
  },
  {
    title: "What Makes Casual Games Fun and Addictive?",
    category: "Game Design",
    date: "December 2025",
    icon: "⭐",
    bg: "from-pink-300 to-rose-100",
  },
  {
    title: "How to Make Your Game Look Premium",
    category: "Art & UI",
    date: "November 2025",
    icon: "🎨",
    bg: "from-purple-300 to-fuchsia-100",
  },
];

function Logo({ light = false }) {
  return (
    <div
      className={`flex items-center gap-2 font-black tracking-tight ${
        light ? "text-white" : "text-[#0284C7]"
      }`}
    >
      <div
        className={`relative h-7 w-7 shrink-0 rounded-full border-[5px] sm:h-8 sm:w-8 sm:border-[6px] lg:h-9 lg:w-9 lg:border-[7px] ${
          light ? "border-white" : "border-[#0284C7]"
        }`}
      >
        <span className="absolute -right-1 top-0.5 h-2.5 w-2.5 rounded-full bg-[#0D9488] sm:top-1 sm:h-3 sm:w-3" />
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
    <header className="fixed left-0 right-0 top-0 z-50 h-[64px] bg-white/85 shadow-[0_2px_18px_rgba(0,0,0,0.06)] backdrop-blur-md sm:h-[76px]">
      <div className="mx-auto grid h-full max-w-[1780px] grid-cols-[auto_auto] items-center px-4 sm:px-7 md:px-10 lg:grid-cols-[1fr_auto_1fr] xl:px-16">
        <a href="/" aria-label="Candle home">
          <Logo />
        </a>

        <nav className="hidden items-center justify-center gap-7 text-base font-bold text-[#121A1A] lg:flex xl:gap-10 xl:text-lg">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-[#0284C7]"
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
              className="block rounded-2xl px-4 py-3 text-base font-black hover:bg-[#E0F2FE]"
            >
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}

function FAQItem({ item, open, onClick }) {
  return (
    <div className="rounded-[24px] bg-white shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
      >
        <span className="text-base font-black sm:text-lg">{item.question}</span>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#BAE6FD] text-xl font-black text-[#0284C7]">
          {open ? "−" : "+"}
        </span>
      </button>

      {open ? (
        <p className="px-5 pb-5 text-sm font-semibold leading-7 text-black/55 sm:px-7 sm:text-base">
          {item.answer}
        </p>
      ) : null}
    </div>
  );
}

export default function SupportPage() {
  const [openFAQ, setOpenFAQ] = useState(0);
  const blogSliderRef = useRef(null);

  const slideBlogs = (direction) => {
    const slider = blogSliderRef.current;
    if (!slider) return;

    const scrollAmount = 360;
    slider.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <main className="min-h-screen bg-[#F0FDFA] text-[#121A1A]">
      <Header />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#BAE6FD] via-[#F0FDFA] to-white px-4 pb-20 pt-32 sm:px-7 md:px-10 lg:pb-28 lg:pt-40">
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-white/55 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#0D9488]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1360px] items-center gap-10 lg:grid-cols-[1fr_0.8fr]">
          <div className="text-center lg:text-left">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-[#0284C7]">
              Support Center
            </p>

            <h1 className="text-[42px] font-black leading-[1.05] tracking-tight sm:text-[62px] lg:text-[82px]">
              How can we help you?
            </h1>

            <p className="mx-auto mt-6 max-w-[820px] text-base font-bold leading-8 text-black/60 sm:text-xl lg:mx-0 lg:text-2xl">
              Find answers, read helpful articles, or contact Candle Games for game
              support, technical issues, business inquiries, and project help.
            </p>

            <div className="mx-auto mt-8 flex max-w-[760px] items-center gap-3 rounded-full bg-white p-3 shadow-xl lg:mx-0">
              <Search className="ml-3 h-6 w-6 shrink-0 text-[#0284C7]" />
              <input
                className="w-full bg-transparent px-2 py-3 text-base font-bold outline-none"
                placeholder="Search FAQ, support, game help..."
              />
            </div>
          </div>

          <div className="relative mx-auto h-[320px] w-full max-w-[460px] sm:h-[380px]">
            <div className="absolute left-1/2 top-1/2 grid h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#0284C7] text-[120px] shadow-2xl">
              🎧
            </div>

            <div className="absolute left-4 top-12 grid h-20 w-20 place-items-center rounded-[24px] bg-white text-4xl shadow-xl">
              💬
            </div>

            <div className="absolute right-4 top-16 grid h-20 w-20 place-items-center rounded-[24px] bg-[#0D9488] text-4xl shadow-xl">
              ❔
            </div>

            <div className="absolute bottom-8 left-14 grid h-20 w-20 place-items-center rounded-[24px] bg-[#FDE68A] text-4xl shadow-xl">
              ⚙️
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F0FDFA] px-4 py-14 sm:px-7 md:px-10 lg:py-20">
        <div className="mx-auto grid max-w-[1360px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {supportCards.map((card) => {
            const Icon = card.Icon;

            return (
              <article
                key={card.title}
                className="rounded-[30px] bg-white p-7 shadow-[0_16px_34px_rgba(0,0,0,0.1)] transition hover:-translate-y-2"
              >
                <div className="grid h-16 w-16 place-items-center rounded-[22px] bg-[#BAE6FD]">
                  <Icon className="h-9 w-9 text-[#0284C7]" />
                </div>

                <h3 className="mt-6 text-xl font-black sm:text-2xl">{card.title}</h3>

                <p className="mt-3 text-sm font-semibold leading-6 text-black/55 sm:text-base">
                  {card.text}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-7 md:px-10 lg:py-24">
        <div className="mx-auto max-w-[1100px]">
          <div className="text-center">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-[#0284C7]">
              FAQ
            </p>

            <h2 className="text-[38px] font-black leading-tight sm:text-[56px] lg:text-[72px]">
              Frequently Asked Questions
            </h2>

            <p className="mx-auto mt-5 max-w-[760px] text-base font-bold leading-7 text-black/55 sm:text-xl">
              Quick answers for game support, development inquiries, publishing,
              payments, and technical issues.
            </p>
          </div>

          <div className="mt-10 grid gap-4">
            {faqs.map((item, index) => (
              <FAQItem
                key={item.question}
                item={item}
                open={openFAQ === index}
                onClick={() => setOpenFAQ(openFAQ === index ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#BAE6FD] px-4 py-16 sm:px-7 md:px-10 lg:py-24">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-[#0284C7]">
                Helpful Blogs
              </p>

              <h2 className="text-[38px] font-black leading-tight sm:text-[56px] lg:text-[72px]">
                Latest support articles
              </h2>

              <p className="mt-4 max-w-[720px] text-base font-bold leading-7 text-black/55 sm:text-xl">
                Learn how to plan, improve, launch, and support your mobile game.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => slideBlogs("left")}
                className="grid h-12 w-12 place-items-center rounded-full bg-white text-[#0284C7] shadow-lg transition hover:scale-105"
                aria-label="Slide blogs left"
              >
                <ChevronLeft className="h-7 w-7" />
              </button>

              <button
                type="button"
                onClick={() => slideBlogs("right")}
                className="grid h-12 w-12 place-items-center rounded-full bg-white text-[#0284C7] shadow-lg transition hover:scale-105"
                aria-label="Slide blogs right"
              >
                <ChevronRight className="h-7 w-7" />
              </button>
            </div>
          </div>

          <div
            ref={blogSliderRef}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            className="mt-10 flex gap-6 overflow-x-auto pb-5 [&::-webkit-scrollbar]:hidden"
          >
            {blogs.map((blog) => (
              <article
                key={blog.title}
                className="w-[82vw] shrink-0 overflow-hidden rounded-[30px] bg-white shadow-[0_16px_36px_rgba(0,0,0,0.14)] transition hover:-translate-y-2 sm:w-[360px]"
              >
                <div
                  className={`grid h-[210px] place-items-center bg-gradient-to-br ${blog.bg} text-[88px]`}
                >
                  {blog.icon}
                </div>

                <div className="p-6">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-[#0284C7]">
                    {blog.category}
                  </p>

                  <h3 className="mt-3 text-xl font-black leading-tight">
                    {blog.title}
                  </h3>

                  <p className="mt-3 text-sm font-semibold text-black/45">
                    {blog.date}
                  </p>

                  <a
                    href="/support"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-black text-[#0284C7]"
                  >
                    Read Article <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F0FDFA] px-4 py-16 sm:px-7 md:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[36px] bg-[#0284C7] p-8 text-white shadow-2xl sm:p-10">
            <HelpCircle className="h-14 w-14" />

            <h2 className="mt-6 text-[32px] font-black leading-tight sm:text-[48px]">
              Still need help?
            </h2>

            <p className="mt-5 text-base font-semibold leading-8 text-white/75 sm:text-lg">
              Send us your issue or project requirement. Our team will review it
              and respond with the next step.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-white px-8 py-4 text-base font-black text-[#0284C7] transition hover:scale-[1.03]"
            >
              Contact Support
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-[30px] bg-white p-7 shadow-[0_14px_30px_rgba(0,0,0,0.1)]">
              <Mail className="h-10 w-10 text-[#0284C7]" />
              <h3 className="mt-5 text-xl font-black">Email Support</h3>
              <p className="mt-3 break-all text-base font-bold text-black/55">
                contact@candlesoftware.org
              </p>
            </div>

            <div className="rounded-[30px] bg-white p-7 shadow-[0_14px_30px_rgba(0,0,0,0.1)]">
              <BookOpen className="h-10 w-10 text-[#0284C7]" />
              <h3 className="mt-5 text-xl font-black">Knowledge Base</h3>
              <p className="mt-3 text-base font-bold leading-7 text-black/55">
                Guides, FAQs, issue fixes, publishing tips, and development articles.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0D9488] px-4 py-10 text-center text-white sm:px-7">
        <div className="mx-auto max-w-[520px]">
          <Logo light />
          <p className="mt-5 text-sm font-semibold leading-7 text-white/70">
            Candle Games creates playful mobile games and helps clients turn ideas
            into polished, launch-ready products.
          </p>
        </div>
      </footer>
    </main>
  );
}