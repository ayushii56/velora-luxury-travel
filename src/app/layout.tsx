import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: {
    default: "VELORA — The World, Beyond Ordinary",
    template: "%s — VELORA",
  },
  description:
    "A premium travel discovery platform for extraordinary destinations, boutique stays and unforgettable experiences.",
  openGraph: {
    title: "VELORA — The World, Beyond Ordinary",
    description: "Find your elsewhere. A considered collection of the world's extraordinary places.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
