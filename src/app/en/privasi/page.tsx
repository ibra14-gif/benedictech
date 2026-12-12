import type { Metadata } from "next";
import InfoPageView, { infoPageTitle } from "@/components/InfoPageView";

export const metadata: Metadata = {
  title: infoPageTitle("privasi", "en"),
};

export default function Page() {
  return <InfoPageView page="privasi" lang="en" />;
}
