import { getTranslations } from "next-intl/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChapterList from "@/components/sections/ChapterList";

export default async function ChaptersPage() {
  const t = await getTranslations("chapters");

  return (
    <>
      <Navbar />
      <div className="pt-14">
        <div
          className="border-b py-12 px-4 md:px-6"
          style={{ borderColor: "var(--color-border)" }}
        >
          <div className="mx-auto max-w-6xl">
            <h1
              className="font-mono text-3xl font-bold"
              style={{ color: "var(--color-text-primary)" }}
            >
              {t("heading")}
            </h1>
          </div>
        </div>
        <ChapterList />
      </div>
      <Footer />
    </>
  );
}
