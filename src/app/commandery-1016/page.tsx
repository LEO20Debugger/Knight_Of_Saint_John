import type { Metadata } from "next";
import { UNIT_PROFILES } from "@/data/units";
import { UnitProfileTemplate } from "@/components/sections/UnitProfileTemplate";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Commandery 1016 | Knights of St. John International",
  description:
    "Commandery 1016 of Knights of St. John International — history, leadership, activities, news and how to get in touch.",
  path: "/commandery-1016",
});

export default function Commandery1016Page() {
  return <UnitProfileTemplate unit={UNIT_PROFILES["1016"]} />;
}
