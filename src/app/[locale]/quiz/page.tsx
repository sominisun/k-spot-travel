import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import { localeParams, resolveLocale } from "@/lib/page-utils";
import Link from "next/link";
import { l } from "@/i18n/config";
import { allShows, getRoute } from "@/lib/data";
import { QUIZ_PROFILES, QUIZ_TRAIT_LABELS } from "@/data/quiz-profiles";
import { lShow } from "@/lib/localize";
import { SectionHeading } from "@/components/ui";
import { QuizClient } from "./QuizClient";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return localeParams();
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ match?: string }>;
}): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  const { match } = await searchParams;
  // Shared result links get a per-show OG card so the share unfurls.
  if (match && allShows.some((s) => s.slug === match)) {
    return pageMetadata(locale, `/quiz`, {
      title: dict.quiz.title,
      description: dict.quiz.sub,
      openGraph: { images: [`/og/quiz/${match}`] },
      twitter: { card: "summary_large_image", images: [`/og/quiz/${match}`] },
    });
  }
  return pageMetadata(locale, `/quiz`, { title: dict.quiz.title, description: dict.quiz.sub });
}

export default async function QuizPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ match?: string }>;
}) {
  const { locale, dict } = await resolveLocale(params);
  const { match } = await searchParams;
  const titles = Object.fromEntries(
    allShows.map((s) => [s.slug, lShow(s, locale).title]),
  );
  const friendMatch = match && titles[match] ? match : undefined;
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <SectionHeading as="h1" title={dict.quiz.title} />
      <p className="mt-2 text-ink-soft">{dict.quiz.sub}</p>
      <QuizClient locale={locale} dict={dict} titles={titles} friendMatch={friendMatch} />
      {locale === "en" ? (
        <>
          <section className="mt-14 border-t border-line pt-8">
            <h2 className="font-display text-2xl font-bold">How the match works</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">
              The quiz asks six things: the scenery you want in the morning, the kind of character you travel like, your pace, your food, your season and what you want to bring home. Each answer adds one or two travel traits, such as coast, slow pace or street food. The editor has given each of the {QUIZ_PROFILES.length} titles below a short trait profile, and the title that shares the most traits with your answers is your match. When two titles tie, the one listed first wins.
            </p>
            <p className="mt-3 leading-relaxed text-ink-soft">
              It is an editorial shortcut, not a personality test. Your answers stay in this browser tab: they are not saved or sent to us, and reloading the page clears them. The result link you can copy contains only the matched title.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold">The {QUIZ_PROFILES.length} titles you can match</h2>
            <p className="mt-2 text-sm text-ink-soft">Each match opens the title’s place guide and one longer route. You can also open them from here without taking the quiz.</p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {QUIZ_PROFILES.map((profile) => {
                const route = getRoute(profile.route);
                return (
                  <li key={profile.slug} className="py-3">
                    <Link href={l(locale, `/shows/${profile.slug}`)} className="font-bold text-ink hover:text-indigo">
                      {titles[profile.slug] ?? profile.title}
                    </Link>
                    <span className="mt-0.5 block text-sm text-ink-soft">
                      {profile.traits.map((trait) => QUIZ_TRAIT_LABELS[trait]).join(" · ")}
                    </span>
                    {route ? (
                      <Link href={l(locale, `/routes/${route.slug}`)} className="mt-0.5 inline-block text-sm font-semibold text-indigo hover:underline">
                        Route: {route.title} →
                      </Link>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold">Quick answers</h2>
            <dl className="mt-4 space-y-4">
              <div>
                <dt className="font-bold">Do I need an account?</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-soft">No. The quiz is free and has no sign-up.</dd>
              </div>
              <div>
                <dt className="font-bold">What if I have not watched my match?</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-soft">
                  Retake the quiz, or <Link href={l(locale, "/shows")} className="font-semibold text-indigo underline underline-offset-2">browse all titles</Link> and start from one you know.
                </dd>
              </div>
              <div>
                <dt className="font-bold">How is this different from My Korea Lens?</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-soft">
                  The quiz picks one title from six taste questions. <Link href={l(locale, "/planner")} className="font-semibold text-indigo underline underline-offset-2">My Korea Lens</Link> starts from three to five titles you choose yourself and suggests a Korea Lens and a city to match.
                </dd>
              </div>
            </dl>
          </section>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                ["Do I need an account?", "No. The quiz is free and has no sign-up."],
                ["What if I have not watched my match?", "Retake the quiz, or browse all titles and start from one you know."],
                ["How is this different from My Korea Lens?", "The quiz picks one title from six taste questions. My Korea Lens starts from three to five titles you choose yourself and suggests a Korea Lens and a city to match."],
              ].map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
            }}
          />
        </>
      ) : null}
    </div>
  );
}
