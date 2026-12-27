"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Send,
  Gamepad2,
  Clock,
  MessageCircle,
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

const contactCards = [
  {
    title: "Project Inquiry",
    text: "Share your game idea, reference game, budget, and timeline.",
    icon: Gamepad2,
  },
  {
    title: "Support",
    text: "Need help with our games or business communication?",
    icon: MessageCircle,
  },
  {
    title: "Response Time",
    text: "We usually reply within 24–48 business hours.",
    icon: Clock,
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
        <span className="absolute -right-1 top-0.5 h-2.5 w-2.5 rounded-full bg-[#FFB199] sm:top-1 sm:h-3 sm:w-3" />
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
              className="block rounded-2xl px-4 py-3 text-base font-black hover:bg-[#FFE8D6]"
            >
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FFE8D6] text-[#121A1A]">
      <Header />

      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFB199] via-[#FFE8D6] to-[#FFF7ED] px-4 pb-20 pt-32 sm:px-7 md:px-10 lg:pb-28 lg:pt-40">
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-white/45 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#047B58]/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1360px] items-center gap-10 lg:grid-cols-[1fr_0.8fr]">
          <div className="text-center lg:text-left">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-[#047B58]">
              Contact Candle Games
            </p>

            <h1 className="text-[42px] font-black leading-[1.05] tracking-tight sm:text-[62px] lg:text-[82px]">
              Let’s build your game together
            </h1>

            <p className="mx-auto mt-6 max-w-[820px] text-base font-bold leading-8 text-black/60 sm:text-xl lg:mx-0 lg:text-2xl">
              Have a game idea, reference game, or development requirement? Send
              us the details and we will help you plan the best roadmap.
            </p>
          </div>

          <div className="relative mx-auto h-[300px] w-full max-w-[460px] sm:h-[360px]">
            <div className="absolute left-1/2 top-1/2 grid h-[220px] w-[300px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[42px] bg-[#FF7A59] text-[110px] shadow-2xl sm:h-[260px] sm:w-[370px] sm:text-[140px]">
              ✉️
            </div>
            <div className="absolute right-8 top-8 grid h-16 w-16 place-items-center rounded-full bg-[#047B58] text-3xl shadow-xl">
              💬
            </div>
            <div className="absolute bottom-8 left-8 grid h-16 w-16 place-items-center rounded-full bg-white text-3xl shadow-xl">
              🌿
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FFE8D6] px-4 py-16 sm:px-7 md:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1360px] gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <div className="rounded-[34px] bg-[#047B58] p-7 text-white shadow-2xl sm:p-9">
              <h2 className="text-3xl font-black leading-tight sm:text-[42px]">
                Tell us about your project
              </h2>

              <p className="mt-5 text-base font-semibold leading-8 text-white/75 sm:text-lg">
                The more details you share, the better we can estimate the
                scope, timeline, features, and development approach.
              </p>

              <div className="mt-8 grid gap-4">
                <div className="flex items-start gap-4">
                  <Mail className="mt-1 h-6 w-6 shrink-0" />
                  <div>
                    <p className="font-black">Email</p>
                    <p className="mt-1 font-semibold text-white/70">
                      contact@candlesoftware.org
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="mt-1 h-6 w-6 shrink-0" />
                  <div>
                    <p className="font-black">Phone / WhatsApp</p>
                    <p className="mt-1 font-semibold text-white/70">
                      +91 8081603447 
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-6 w-6 shrink-0" />
                  <div>
                    <p className="font-black">Location</p>
                    <p className="mt-1 font-semibold text-white/70">
                      Hitech City, Hyderabad, India(500081) serving clients globally
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {contactCards.map((card) => {
                const Icon = card.icon;

                return (
                  <div
                    key={card.title}
                    className="rounded-[28px] bg-white p-6 shadow-[0_14px_30px_rgba(0,0,0,0.12)]"
                  >
                    <Icon className="h-9 w-9 text-[#047B58]" />
                    <h3 className="mt-4 text-xl font-black">{card.title}</h3>
                    <p className="mt-2 text-sm font-semibold leading-6 text-black/55">
                      {card.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <form className="rounded-[36px] bg-white p-5 shadow-2xl sm:p-8 lg:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-black text-black/70">
                  Your Name
                </label>
                <input
                  className="w-full rounded-2xl border border-black/10 bg-[#FFF7ED] px-5 py-4 text-base font-bold outline-none transition focus:border-[#047B58]"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-black text-black/70">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full rounded-2xl border border-black/10 bg-[#FFF7ED] px-5 py-4 text-base font-bold outline-none transition focus:border-[#047B58]"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-black text-black/70">
                  Phone / WhatsApp
                </label>
                <input
                  className="w-full rounded-2xl border border-black/10 bg-[#FFF7ED] px-5 py-4 text-base font-bold outline-none transition focus:border-[#047B58]"
                  placeholder="Enter phone number"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-black text-black/70">
                  Project Type
                </label>
                <select className="w-full rounded-2xl border border-black/10 bg-[#FFF7ED] px-5 py-4 text-base font-bold outline-none transition focus:border-[#047B58]">
                  <option>Game Development</option>
                  <option>Unity Development</option>
                  <option>Game UI/UX</option>
                  <option>Backend / Admin Panel</option>
                  <option>Publishing / Store Assets</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-black text-black/70">
                  Budget Range
                </label>
                <select className="w-full rounded-2xl border border-black/10 bg-[#FFF7ED] px-5 py-4 text-base font-bold outline-none transition focus:border-[#047B58]">
                  <option>Select budget range</option>
                  <option>₹50,000 - ₹1,00,000</option>
                  <option>₹1,00,000 - ₹3,00,000</option>
                  <option>₹3,00,000 - ₹5,00,000</option>
                  <option>₹5,00,000+</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-black text-black/70">
                  Project Details
                </label>
                <textarea
                  className="min-h-[180px] w-full rounded-2xl border border-black/10 bg-[#FFF7ED] px-5 py-4 text-base font-bold outline-none transition focus:border-[#047B58]"
                  placeholder="Tell us about your game idea, reference game, features, timeline, and target platform..."
                />
              </div>
            </div>

            <button
              type="button"
              className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#047B58] px-8 py-5 text-base font-black text-white transition hover:scale-[1.02] sm:text-lg"
            >
              Send Project Inquiry
              <Send className="h-5 w-5" />
            </button>

            <p className="mt-5 text-center text-sm font-semibold leading-6 text-black/45">
              This form is currently frontend-only. Later we can connect it with
              email, WhatsApp, Google Sheets, or your admin panel.
            </p>
          </form>
        </div>
      </section>

      <section className="bg-[#FFF7ED] px-4 py-16 sm:px-7 md:px-10 lg:py-24">
        <div className="mx-auto max-w-[1000px] rounded-[36px] bg-[#28263A] p-8 text-center text-white shadow-2xl sm:p-12">
          <h2 className="text-[32px] font-black leading-tight sm:text-[52px]">
            Ready to start?
          </h2>

          <p className="mx-auto mt-5 max-w-[760px] text-base font-semibold leading-8 text-white/65 sm:text-xl">
            Send your reference game link and idea. We will help you understand
            the scope, cost, timeline, and best version to build first.
          </p>

          <a
            href="mailto:contact@candlegames.com"
            className="mt-8 inline-flex rounded-full bg-[#FFB199] px-9 py-4 text-base font-black text-[#121A1A] transition hover:scale-[1.03] sm:text-lg"
          >
            Email Us Directly
          </a>
        </div>
      </section>

      <footer className="bg-[#28263A] px-4 py-10 text-center text-white sm:px-7">
        <div className="mx-auto max-w-[520px]">
          <Logo light />
          <p className="mt-5 text-sm font-semibold leading-7 text-white/55">
            Candle Games creates playful mobile games and helps clients turn
            ideas into polished, launch-ready products.
          </p>
        </div>
      </footer>
    </main>
  );
}