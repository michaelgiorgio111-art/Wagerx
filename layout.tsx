import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WAGERX — AI Sports Intelligence",
  description: "Sports analytics and transparent prediction tracking."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
