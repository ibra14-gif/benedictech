import type { Metadata } from "next";
import InfoPageView, { infoPageTitle } from "@/components/InfoPageView";

export const metadata: Metadata = {
  title: infoPageTitle("privasi", "id"),
};

export default function Page() {
  return <InfoPageView page="privasi" lang="id" />;
}
