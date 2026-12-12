import type { Metadata } from "next";
import InfoPageView, { infoPageTitle } from "@/components/InfoPageView";

export const metadata: Metadata = {
  title: infoPageTitle("koreksi", "id"),
};

export default function Page() {
  return <InfoPageView page="koreksi" lang="id" />;
}
