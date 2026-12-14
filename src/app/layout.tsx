import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SideNav } from "@/components";

const runescape = localFont({
  src: "../fonts/runescape.ttf",
  variable: "--font-runescape",
  display: "swap",
});

const runescapeSmall = localFont({
  src: "../fonts/runescape-small.ttf",
  variable: "--font-runescape-small",
  display: "swap",
});

const runescapeBold = localFont({
  src: "../fonts/runescape-bold.ttf",
  variable: "--font-runescape-bold",
  weight: "700",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GnomeTracker: An OSRS Account Tracker",
  description: "Track skills and goals for an Old School RuneScape ironman.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${runescape.variable} ${runescapeSmall.variable} ${runescapeBold.variable} h-full`}
    >
      <body className="min-h-full flex">
        <SideNav />
        {children}
      </body>
    </html>
  );
}
