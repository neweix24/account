import type { Metadata } from "next";
import { EcosystemFrame } from "@/components/ecosystem-frame";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Neweix Account | One identity for Neweix",
    template: "%s | Neweix Account",
  },
  description: "One secure, central Account for your Neweix services, personal and business profiles.",
  applicationName: "Neweix",
  metadataBase: new URL("https://www.accounts.neweix.com"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><EcosystemFrame>{children}</EcosystemFrame></body></html>;
}
