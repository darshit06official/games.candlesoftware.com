import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Tag } from "lucide-react";
import { articles, getArticleBySlug } from "@/data/articles";

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found | Candle Games",
    };
  }

  return {
    title: `${article.title} | Candle Games`,
    description: article.shortDescription,
  };
}

export default async function ArticleDetailPage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const paragraphs = article.longDescription
    .trim()
    .split("\n")
    .filter((paragraph) => paragraph.trim() !== "");

  return (
    <main className="min-h-screen bg-[#F6FAF6] text-[#121A1A]">
      <section className="px-4 py-10 sm:px-7 md:px-10 lg:py-16">
        <div className="mx-auto max-w-[960px]">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-[#047B58] shadow-lg transition hover:scale-[1.03]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to About
          </Link>

          <article className="mt-8 overflow-hidden rounded-[34px] bg-white shadow-[0_18px_44px_rgba(0,0,0,0.12)]">
            <div
              className={`relative h-[260px] bg-gradient-to-br ${article.bg} sm:h-[360px] lg:h-[460px]`}
            >
              <Image
                src={article.poster}
                alt={article.title}
                fill
                sizes="(max-width: 640px) 100vw, 960px"
                className="object-cover"
                priority
              />
            </div>

            <div className="p-6 sm:p-9 lg:p-12">
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E7FFD7] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#047B58]">
                  <Tag className="h-4 w-4" />
                  {article.category}
                </span>

                <span className="inline-flex items-center gap-2 rounded-full bg-[#F1F5F9] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-black/55">
                  <CalendarDays className="h-4 w-4" />
                  {article.date}
                </span>
              </div>

              <h1 className="mt-6 text-[34px] font-black leading-tight sm:text-[48px] lg:text-[58px]">
                {article.title}
              </h1>

              <p className="mt-5 text-lg font-bold leading-8 text-black/55 sm:text-xl">
                {article.shortDescription}
              </p>

              <div className="mt-10 space-y-6 text-base font-semibold leading-8 text-black/65 sm:text-lg">
                {paragraphs.map((paragraph, index) => (
                  <p key={`${article.slug}-paragraph-${index}`}>
                    {paragraph.trim()}
                  </p>
                ))}
              </div>
            </div>
          </article>

          <div className="mt-10 rounded-[30px] bg-[#08764F] p-7 text-center text-white shadow-xl sm:p-10">
            <h2 className="text-2xl font-black sm:text-4xl">
              Want to build a game with Candle Games?
            </h2>

            <p className="mx-auto mt-4 max-w-[680px] text-sm font-semibold leading-7 text-white/65 sm:text-base">
              Share your idea, reference game, or project requirement. We can help
              you plan, design, develop, and launch a professional mobile game.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex rounded-full bg-[#CFF47C] px-8 py-4 text-base font-black text-[#121A1A] transition hover:scale-[1.03]"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}