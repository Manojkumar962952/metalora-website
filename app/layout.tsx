import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "METALORA | Metal Printing & Design",
  description: "Premium custom metal printing in Coimbatore. Industrial nameplates, signage, decorative panels and custom metal prints.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
