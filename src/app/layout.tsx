import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@/styles/globals.css";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionRuntime } from "@/components/layout/MotionRuntime";
import { BackToTop } from "@/components/ui/BackToTop";

export const metadata: Metadata = {
  title: {
    default: "Knights of St. John International | Commandery 1016 & Laux 881",
    template: "%s",
  },
  description:
    "Discover Knights of St. John International through the joint website of Commandery 1016 and Laux 881. Learn about Catholic faith, brotherhood, charitable service, activities, and how to express interest in the appropriate unit.",
  openGraph: {
    title: "Knights of St. John International | Commandery 1016 & Laux 881",
    description:
      "Faith. Brotherhood. Charity. Service. The joint website of Commandery 1016 and Laux 881, Magodo, Lagos.",
    type: "website",
  },
  icons: {
    icon: "/images/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1428",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NG" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>
        <MotionRuntime />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
