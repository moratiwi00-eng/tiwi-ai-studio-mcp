
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tiwi AI Studio",
  description: "Unified MCP Server - Tiwi AI Studio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
