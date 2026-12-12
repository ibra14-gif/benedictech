import type { Metadata } from "next";
import InfoPageView, { infoPageTitle } from "@/components/InfoPageView";

export const metadata: Metadata = {
  title: infoPageTitle("koreksi", "en"),
};

export default function Page() {
  return <InfoPageView page="koreksi" lang="en" />;
}
