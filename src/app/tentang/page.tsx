import type { Metadata } from "next";
import InfoPageView, { infoPageTitle } from "@/components/InfoPageView";

export const metadata: Metadata = {
  title: infoPageTitle("tentang", "id"),
};

export default function Page() {
  return <InfoPageView page="tentang" lang="id" />;
}
