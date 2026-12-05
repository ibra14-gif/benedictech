import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

export const metadata: Metadata = {
  title: "Benedictech — Business & Technology News",
  description:
    "Benedictech is a daily news project summarizing the most important stories in business and technology.",
};

export default function Page() {
  return <HomePage lang="en" />;
}
