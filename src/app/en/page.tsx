import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

export const metadata: Metadata = {
  title: "Benedictech | Selected News, Without Noise",
  description:
    "Benedictech is an Indonesian-language business and technology news outlet published every morning, summarizing and examining the most important stories in business and technology.",
};

export default function Page() {
  return <HomePage lang="en" />;
}
