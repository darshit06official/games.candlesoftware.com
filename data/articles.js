export const articles = [
  {
    title: "Candle Games Unveils New Game Ideas for Global Players",
    slug: "candle-games-new-game-ideas",
    category: "Gaming",
    date: "April 2026",
    poster: "/blogs/candle-games-new-ideas.webp",
    bg: "from-sky-300 to-cyan-100",
    shortDescription:
      "Candle Games is working on new casual game ideas built for global mobile players.",
    longDescription: `
Candle Games continues to explore new mobile game ideas designed for global players who enjoy simple, fun, and polished gameplay experiences.

Our focus is to create games that are easy to understand, quick to play, and enjoyable for a wide audience. From casual adventures to board games and simulation concepts, every idea is shaped around strong gameplay loops, clean visuals, and mobile-first performance.

We believe evergreen games are built through continuous improvement. That means testing ideas, improving player experience, polishing visuals, and preparing each product for long-term growth.
    `,
  },
  {
    title: "Mobile Game Report: Casual Games Continue to Grow",
    slug: "mobile-game-report-casual-games-growth",
    category: "Report",
    date: "March 2026",
    poster: "/blogs/casual-games-growth.webp",
    bg: "from-blue-100 to-indigo-100",
    shortDescription:
      "Casual mobile games continue to attract players because of simple controls and fast entertainment.",
    longDescription: `
Casual games continue to grow because they are easy to play, quick to understand, and suitable for a wide range of users.

Players today prefer games that offer instant fun without complicated onboarding. Puzzle games, runner games, board games, simulation games, and simple progression-based games continue to perform well across mobile platforms.

For studios and founders, this creates a strong opportunity. A well-designed casual game with clean UI, satisfying feedback, ads, analytics, and strong store presentation can reach global audiences with relatively simple gameplay mechanics.
    `,
  },
  {
    title: "Building a Strong Game Studio Culture",
    slug: "building-strong-game-studio-culture",
    category: "Culture",
    date: "February 2026",
    poster: "/blogs/game-studio-culture.webp",
    bg: "from-purple-300 to-pink-100",
    shortDescription:
      "A strong game studio culture is built on creativity, ownership, polish, and consistent improvement.",
    longDescription: `
A game studio is not only about code, art, and publishing. It is also about culture.

At Candle Games, we believe a strong studio culture should encourage creativity, responsibility, discipline, and constant improvement. Every game needs a clear vision, but it also needs small daily improvements in gameplay, visuals, performance, and user experience.

A good studio culture helps the team make better decisions, improve faster, and build products that players remember.
    `,
  },
  {
    title: "Data-Driven Development for Better Mobile Games",
    slug: "data-driven-development-mobile-games",
    category: "Data",
    date: "January 2026",
    poster: "/blogs/data-driven-game-development.webp",
    bg: "from-blue-400 to-indigo-200",
    shortDescription:
      "Data helps mobile game teams improve retention, monetization, difficulty, and player experience.",
    longDescription: `
Data-driven development helps game teams understand what players actually do inside a game.

Instead of only guessing, developers can track onboarding, level completion, session time, ad performance, retention, and user behavior. This helps improve the game loop, difficulty balance, rewards, and monetization.

For mobile games, data is especially important after launch. The first version is only the beginning. Real growth comes from updates, experiments, polish, and better decisions based on player behavior.
    `,
  },
  {
    title: "Turning Game Ideas into Timeless Casual Experiences",
    slug: "turning-game-ideas-into-casual-experiences",
    category: "Studio",
    date: "December 2025",
    poster: "/blogs/timeless-casual-games.webp",
    bg: "from-lime-200 to-emerald-100",
    shortDescription:
      "A simple game idea can become a timeless casual experience with the right loop, polish, and presentation.",
    longDescription: `
Many successful casual games start from a simple idea.

The real difference comes from execution. A strong casual game needs a clear core loop, satisfying feedback, simple controls, smooth performance, strong visuals, and a reason for players to come back.

At Candle Games, our approach is to turn raw ideas into polished mobile experiences. We focus on gameplay clarity, visual identity, launch assets, and long-term improvement.
    `,
  },
];

export function getArticleBySlug(slug) {
  return articles.find((article) => article.slug === slug);
}