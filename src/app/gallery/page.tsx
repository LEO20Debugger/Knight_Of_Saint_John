import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FilterableGallery } from "@/components/sections/FilterableGallery";
import { PendingNote } from "@/components/ui/PendingNote";

export const metadata: Metadata = {
  title: "Gallery | Commandery 1016 & Laux 881",
  description:
    "Photographs from approved public events and activities of Commandery 1016 and Laux 881.",
  openGraph: {
    title: "Gallery | Commandery 1016 & Laux 881",
    description:
      "Photographs from approved public events and activities of Commandery 1016 and Laux 881.",
    type: "website",
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        headingLines={[
          [{ text: "Moments of" }, { text: "faith and service.", italic: true }],
        ]}
        lead="Images from approved public events and activities, each labelled with the unit represented."
      />

      <section className="section">
        <div className="container">
          <FilterableGallery />

          <div style={{ marginTop: 40 }}>
            <PendingNote title="Photography:">
              obtain permission before publishing identifiable people,
              particularly minors, and do not publish restricted or confidential
              material.
            </PendingNote>
          </div>
        </div>
      </section>
    </>
  );
}
