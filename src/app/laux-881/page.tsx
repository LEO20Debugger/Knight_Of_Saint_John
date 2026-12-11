import type { Metadata } from "next";
import { UNIT_PROFILES } from "@/data/units";
import { UnitProfileTemplate } from "@/components/sections/UnitProfileTemplate";

export const metadata: Metadata = {
  title: "Laux 881 | Knights of St. John International",
  description:
    "Laux 881 of Knights of St. John International — history, leadership, activities, news and how to get in touch.",
  openGraph: {
    title: "Laux 881 | Knights of St. John International",
    description:
      "Laux 881 of Knights of St. John International — history, leadership, activities, news and how to get in touch.",
    type: "website",
  },
};

export default function Laux881Page() {
  return <UnitProfileTemplate unit={UNIT_PROFILES["881"]} />;
}
