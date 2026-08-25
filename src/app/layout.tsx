import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prophet Chronology Explorer",
  description: "An interactive research tool for comparing historical chronology and calendar models.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
