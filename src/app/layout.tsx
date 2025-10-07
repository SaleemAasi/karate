import type { Metadata } from "next";


import { Providers } from "@/store/providers";
import LayoutWrapper from "@/components/LayoutWrapper"; // ✅ new client wrapper




export const metadata: Metadata = {
  title: "Suhalat",
  description: "Suhalat",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body >
        <Providers>
          <LayoutWrapper>{children}</LayoutWrapper>
        </Providers>
      </body>
    </html>
  );
}
