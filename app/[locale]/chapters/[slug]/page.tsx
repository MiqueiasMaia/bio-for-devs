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
import TableOfContents from "@/components/chapter/TableOfContents";
import ChapterNav from "@/components/chapter/ChapterNav";
import ChapterViz from "@/components/chapter/ChapterViz";
import PartVizSection from "@/components/chapter/PartVizSection";
import { findGlossaryEntriesInContent } from "@/lib/glossary";
import { GlossaryProvider } from "@/components/glossary/GlossaryProvider";
import GlossaryPanel from "@/components/glossary/GlossaryPanel";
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgress />
      <Navbar />

      <GlossaryProvider entries={glossaryEntries} locale={locale}>
      <div className="mx-auto max-w-6xl px-4 pt-24 pb-16 md:px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_280px]">
          {/* Main content */}
          <main className="min-w-0">
            {/* Chapter header */}
            <header className="mb-10 border-b pb-8" style={{ borderColor: "var(--color-border)" }}>
              <div className="flex items-start gap-6">
              <div className="min-w-0 flex-1">
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span
                  className="font-brand text-xs uppercase tracking-widest"
                  style={{ color: "var(--color-accent-green)" }}
                >
                  {t("part")} {meta.part.number}
                </span>
                <span style={{ color: "var(--color-border-bright)" }}>·</span>
                <span
                  className="font-brand text-xs"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {meta.chapter.number}
                </span>
                <span style={{ color: "var(--color-border-bright)" }}>·</span>
                <span
                  className="font-brand text-xs"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {frontmatter.estimatedMinutes} {t("estimatedRead")}
                </span>
              </div>

              <h1
                className="font-brand text-3xl font-bold leading-tight tracking-tight md:text-4xl"
                style={{ color: "var(--color-text-primary)" }}
              >
                {frontmatter.title}
              </h1>

              {frontmatter.description && (
                <p
                  className="mt-4 text-base leading-relaxed"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {frontmatter.description}
                </p>
              )}

              {frontmatter.tags && frontmatter.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {frontmatter.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-brand text-[10px] uppercase tracking-wider border px-2 py-0.5"
                      style={{
                        color: "var(--color-text-muted)",
                        borderColor: "var(--color-border-bright)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              </div>
              <ChapterViz part={meta.part.number} />
              </div>
            </header>

            {/* MDX body */}
            <article className="max-w-[68ch]">
              <PartVizSection part={meta.part.number} slug={slug} />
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

            {/* Prev / Next */}
            <ChapterNav
              prev={prev}
              next={next}
              locale={locale}
              prevLabel={t("previousChapter")}
              nextLabel={t("nextChapter")}
            />
          </main>

          {/* TOC sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-20">
              <TableOfContents
                headings={headings}
                label={t("tableOfContents")}
              />
              <div className="mt-8">
                <GlossaryPanel />
              </div>
            </div>
          </aside>
        </div>
      </div>
      <div className="lg:hidden">
        <GlossaryPanel />
      </div>
      </GlossaryProvider>

      <Footer />
    </>
  );
}
