import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/context/query-provider";
import { AudioProvider } from "@/context/audio-provider";
import { LayoutWrapper } from "@/components/layout";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Playground",
  description: "A creative collective and event series",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${ibmPlexMono.variable} font-mono antialiased`}>
        <QueryProvider>
          <AudioProvider>
            <LayoutWrapper>{children}</LayoutWrapper>
          </AudioProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
