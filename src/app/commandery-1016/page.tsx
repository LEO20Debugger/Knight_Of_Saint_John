import type { Metadata } from "next";
import { UNIT_PROFILES } from "@/data/units";
import { UnitProfileTemplate } from "@/components/sections/UnitProfileTemplate";

export const metadata: Metadata = {
  title: "Commandery 1016 | Knights of St. John International",
  description:
    "Commandery 1016 of Knights of St. John International — history, leadership, activities, news and how to get in touch.",
  openGraph: {
    title: "Commandery 1016 | Knights of St. John International",
    description:
      "Commandery 1016 of Knights of St. John International — history, leadership, activities, news and how to get in touch.",
    type: "website",
  },
};

export default function Commandery1016Page() {
  return <UnitProfileTemplate unit={UNIT_PROFILES["1016"]} />;
}
