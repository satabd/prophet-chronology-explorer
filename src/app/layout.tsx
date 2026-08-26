import type { Metadata } from "next";
import "./globals.css";
import { LocaleProvider } from "@/components/LocaleProvider";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Prophet Chronology Explorer",
  description: "An interactive research tool for comparing historical chronology and calendar models.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><LocaleProvider><SiteHeader />{children}</LocaleProvider></body></html>;
}
