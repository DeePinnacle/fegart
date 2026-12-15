import type { Metadata } from "next";
import CategoryBrowser from "@/components/category-browser";
import EditorialHero from "@/components/editorial-hero";

export const metadata: Metadata = {
  title: "Works | FEGART",
  description: "Explore the FEGART collection by category.",
};

export default function WorksPage() {
  return (
    <main className="works-page">
      <EditorialHero
        actionHref="#categories"
        actionLabel="Browse the collection"
        description="Explore paintings and drawings by category."
        imageSrc="/hero-image-02.jpg"
        section="Works"
        title="Works"
      />
      <CategoryBrowser />
    </main>
  );
}
