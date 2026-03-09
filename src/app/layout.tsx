import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "oilfun — $OILFUN Token",
  description: "Every $OILFUN transaction funds live oil CFD positions. Code runs the barrel.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
