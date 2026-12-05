import type { Metadata } from "next";
import { articles } from "@/lib/seed";
import ArticlePageView, {
  articleMetadata,
} from "@/components/ArticlePageView";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return articleMetadata(slug, "en");
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ArticlePageView slug={slug} lang="en" />;
}
