import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { loadChapter } from "@/lib/mdx";
import { findChapter, getAdjacentChapters, CURRICULUM } from "@/lib/chapters";
import { getMdxComponents } from "@/components/mdx";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ReadingProgress from "@/components/chapter/ReadingProgress";
import ChapterNav from "@/components/chapter/ChapterNav";
import ChapterDrawers from "@/components/chapter/ChapterDrawers";
import { findGlossaryEntriesInContent } from "@/lib/glossary";
import { GlossaryProvider } from "@/components/glossary/GlossaryProvider";
import {
  BASE_URL,
  localizedAlternates,
  localizedUrl,
  openGraphLocale,
} from "@/lib/seo";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  const locales = ["en", "pt"];
  for (const locale of locales) {
    for (const part of CURRICULUM) {
      for (const chapter of part.chapters) {
        params.push({ locale, slug: chapter.slug });
      }
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const data = await loadChapter(slug, locale);
  if (!data) return {};
  const path = `/chapters/${slug}`;

  return {
    title: data.frontmatter.title,
    description: data.frontmatter.description,
    alternates: localizedAlternates(locale, path),
    openGraph: {
      type: "article",
      title: data.frontmatter.title,
      description: data.frontmatter.description,
      url: localizedUrl(locale, path),
      locale: openGraphLocale(locale),
      authors: [localizedUrl(locale, "/about")],
    },
  };
}

export default async function ChapterPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("chapter");

  const data = await loadChapter(slug, locale);
  if (!data) notFound();

  const meta = findChapter(slug);
  if (!meta) notFound();

  const { prev, next } = getAdjacentChapters(slug);
  const { frontmatter, content, headings } = data;
  const glossaryEntries = findGlossaryEntriesInContent(content, locale);
  const mdxComponents = getMdxComponents(locale);

  const pageUrl = localizedUrl(locale, `/chapters/${slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    headline: frontmatter.title,
    description: frontmatter.description,
    url: pageUrl,
    inLanguage: locale === "pt" ? "pt-BR" : "en",
    keywords: frontmatter.tags?.join(", "),
    author: { "@id": `${BASE_URL}/#author` },
    publisher: { "@id": `${BASE_URL}/#website` },
    isPartOf: { "@id": `${BASE_URL}/#website` },
  };

  const tc = await getTranslations("chapters");
  const pt = locale === "pt";
  const partNo = String(meta.part.number).padStart(2, "0");
  const partTitle = tc(`parts.${meta.part.number}`);
  const index = meta.part.chapters.findIndex((c) => c.slug === slug);
  const labCount = (content.match(/<Lab\b/g) ?? []).length;
  const partChapters = meta.part.chapters.map((c) => ({
    slug: c.slug,
    number: c.number,
    title: pt ? c.titlePt : c.titleEn,
    current: c.slug === slug,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgress />
      <Navbar />

      <GlossaryProvider entries={glossaryEntries} locale={locale}>
        <main className="mx-auto w-full max-w-[1440px] px-5 pt-24 pb-20 md:px-10 lg:px-16">
          <ChapterDrawers
            partLabel={`${t("part")} ${partNo}`}
            position={pt ? `${index + 1} de ${meta.part.chapters.length}` : `${index + 1} of ${meta.part.chapters.length}`}
            chapters={partChapters}
            headings={headings}
            locale={locale}
          />

          <header className="mt-12 mb-14 lg:w-3/4">
            <p className="text-[15px] font-semibold" style={{ color: "var(--color-text-muted)" }}>
              {t("part")} {partNo} · {partTitle}
            </p>
            <p
              className="mt-6 font-bold leading-none tracking-tight"
              style={{ color: "var(--color-brand)", fontSize: "clamp(56px, 7vw, 88px)" }}
              aria-hidden="true"
            >
              {meta.chapter.number}
            </p>
            <h1
              className="mt-3 font-bold leading-[1.02] tracking-tight"
              style={{ color: "var(--color-primary)", fontSize: "clamp(40px, 5.2vw, 72px)" }}
            >
              {frontmatter.title}
            </h1>
            {frontmatter.description && (
              <p className="mt-6 max-w-[36ch] text-xl leading-snug md:text-2xl" style={{ color: "var(--color-text-secondary)" }}>
                {frontmatter.description}
              </p>
            )}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px]" style={{ color: "var(--color-text-muted)" }}>
              <span>{frontmatter.estimatedMinutes} {t("estimatedRead")}</span>
              {labCount > 0 && (
                <span>{labCount} {labCount === 1 ? "lab" : "labs"}</span>
              )}
              {frontmatter.tags?.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full px-3 py-1 text-sm font-semibold"
                  style={{ backgroundColor: "var(--color-surface-hover)", color: "var(--color-text-secondary)" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <article className="chapter-prose">
            <MDXRemote
              source={content}
              components={mdxComponents}
              options={{
                blockJS: false,
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [rehypeSlug],
                },
              }}
            />
          </article>

          <ChapterNav
            prev={prev}
            next={next}
            locale={locale}
            prevLabel={t("previousChapter")}
            nextLabel={t("nextChapter")}
          />
        </main>
      </GlossaryProvider>

      <Footer />
    </>
  );
}
