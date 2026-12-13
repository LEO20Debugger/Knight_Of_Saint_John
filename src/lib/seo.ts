import type { Metadata } from "next";

export const SITE_URL = "https://www.ksji1016.org";
export const SITE_NAME =
  "Knights of St. John International — Commandery 1016 & Laux 881";

export const DEFAULT_OG_IMAGE = {
  url: "/images/og-share.jpg",
  width: 1200,
  height: 630,
  alt: "Knights of St. John International — Commandery 1016 & Laux 881, Magodo, Lagos",
} as const;

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
}

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_NG",
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
