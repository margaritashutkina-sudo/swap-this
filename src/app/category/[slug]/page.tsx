import { notFound } from "next/navigation";
import data from "@/data.json";
import { toCategoryName, toTitle, toEmoji } from "@/lib/category-utils";
import CategoryClient from "./CategoryClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const categoryName = toCategoryName(slug);
  const items = data.filter((d) => d.category === categoryName);

  if (items.length === 0) notFound();

  return (
    <CategoryClient
      title={toTitle(slug)}
      emoji={toEmoji(slug)}
      items={items}
    />
  );
}
