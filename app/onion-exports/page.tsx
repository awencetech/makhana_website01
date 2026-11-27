import type { Metadata } from "next";
import { OnionExportPage } from "@/components/OnionExportPage";

export const metadata: Metadata = {
  title: "Fresh Onion Exports | Veltrix Global Trading",
  description:
    "Premium fresh red and white onion exports from India for international importers, wholesalers and distributors.",
};

export default function OnionExportsRoute() {
  return <OnionExportPage />;
}
