import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Download,
  Star,
  CheckCircle2,
  Image as ImageIcon,
  Gamepad2,
} from "lucide-react";
import { games, getGameBySlug } from "@/data/games";
import ScreenshotSlider from "./ScreenshotSlider";

export function generateStaticParams() {
  return games.map((game) => ({
    slug: game.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    return {
      title: "Game Not Found | Candle Games",
    };
  }

  return {
    title: `${game.name} | Candle Games`,
    description: game.shortDescription,
  };
}

export default async function GameDetailPage({ params }) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    notFound();
  }

  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-b from-[#FFE4A8] via-[#FFE8B9] to-[#FFF2CE] text-[#121A1A]">
      <section className="relative px-4 pb-20 pt-10 sm:px-7 md:px-10 lg:pb-28">
        <div className="pointer-events-none absolute -left-28 top-20 h-80 w-80 rounded-full bg-white/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-28 top-72 h-96 w-96 rounded-full bg-[#CFF47C]/70 blur-3xl" />

        <div className="relative mx-auto max-w-[1360px]">
          <Link
            href="/games"
            className="inline-flex items-center gap-2 rounded-full bg-white/70 px-5 py-3 text-sm font-black text-[#047B58] shadow-lg transition hover:scale-[1.03]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Games
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div
              className={`relative min-h-[380px] overflow-hidden rounded-[38px] bg-gradient-to-br ${game.bg} p-8 shadow-[0_24px_60px_rgba(0,0,0,0.18)] sm:min-h-[480px]`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.60),transparent_40%)]" />

              <div className="absolute right-6 top-6 z-20 grid h-14 w-14 place-items-center rounded-2xl bg-white/70 shadow-lg backdrop-blur">
                <Star className="h-7 w-7 fill-[#047B58] text-[#047B58]" />
              </div>

              <div className="relative z-10 flex min-h-[320px] items-center justify-center sm:min-h-[420px]">
                <div className="relative h-[260px] w-[260px] overflow-hidden rounded-[42px] shadow-2xl sm:h-[340px] sm:w-[340px]">
                  <Image
                    src={game.image}
                    alt={`${game.name} game icon`}
                    fill
                    sizes="(max-width: 640px) 260px, 340px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-black uppercase tracking-[0.28em] text-[#047B58]">
                {game.category}
              </p>

              <h1 className="mt-4 text-[44px] font-black leading-none tracking-tight sm:text-[62px] md:text-[76px] lg:text-[86px]">
                {game.name}
              </h1>

              <p className="mt-6 max-w-[720px] text-lg font-bold leading-8 text-black/60 sm:text-xl">
                {game.shortDescription}
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                {game.is_live ? (
                  <a
                    href={game.downloadLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#047B58] px-8 py-4 text-base font-black text-white shadow-xl transition hover:scale-[1.03] sm:text-lg"
                  >
                    <Download className="h-5 w-5" />
                    Download Game
                  </a>
                ) : null}

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#28263A] px-8 py-4 text-base font-black text-white shadow-xl transition hover:scale-[1.03] sm:text-lg"
                >
                  <Gamepad2 className="h-5 w-5" />
                  Make Game Similar Like This
                </Link>

                <Link
                  href="#screenshots"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-black text-[#047B58] shadow-xl transition hover:scale-[1.03] sm:text-lg"
                >
                  <ImageIcon className="h-5 w-5" />
                  View Screenshots
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
            <section className="rounded-[34px] bg-white p-6 shadow-[0_18px_40px_rgba(0,0,0,0.12)] sm:p-8 lg:p-10">
              <p className="text-sm font-black uppercase tracking-[0.24em] text-[#047B58]">
                Description
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                About {game.name}
              </h2>

              <p className="mt-5 text-base font-semibold leading-8 text-black/60 sm:text-lg">
                {game.longDescription}
              </p>
            </section>

            <section className="rounded-[34px] bg-[#047B58] p-6 text-white shadow-[0_18px_40px_rgba(0,0,0,0.12)] sm:p-8 lg:p-10">
              <p className="text-sm font-black uppercase tracking-[0.24em] text-white/70">
                Features
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Game Features
              </h2>

              <div className="mt-6 grid gap-3">
                {(game.features || []).map((feature, index) => (
                  <div
                    key={`${game.slug}-feature-${index}`}
                    className="flex items-start gap-3 rounded-2xl bg-white/12 p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#CFF47C]" />
                    <p className="text-sm font-bold leading-6 sm:text-base">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section id="screenshots" className="mt-16">
            <div className="text-center">
              <p className="text-sm font-black uppercase tracking-[0.24em] text-[#047B58]">
                Screenshots
              </p>

              <h2 className="mt-3 text-[38px] font-black leading-tight sm:text-[54px] md:text-[64px]">
                Game Screenshots
              </h2>

              <p className="mx-auto mt-4 max-w-[720px] text-base font-bold leading-7 text-black/55 sm:text-xl">
                Preview gameplay visuals, UI screens, and in-game experience.
              </p>
            </div>

            <ScreenshotSlider
              screenshots={game.screenshots || []}
              gameName={game.name}
              isPortrait={game.is_screen_portrait}
            />
          </section>

          <section className="mt-16 rounded-[38px] bg-[#28263A] p-8 text-center text-white shadow-2xl sm:p-10 lg:p-14">
            <h2 className="text-[32px] font-black leading-tight sm:text-[46px] lg:text-[54px]">
              Want a game like {game.name}?
            </h2>

            <p className="mx-auto mt-5 max-w-[760px] text-base font-semibold leading-7 text-white/60 sm:text-xl">
              Share your idea or reference game. Candle Games can help you plan,
              design, develop, and launch a professional mobile game.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#CFF47C] px-10 py-4 text-base font-black text-[#121A1A] transition hover:scale-[1.03] sm:text-lg"
            >
              <Gamepad2 className="h-5 w-5" />
              Make Game Similar Like This
            </Link>
          </section>
        </div>
      </section>
    </main>
  );
}