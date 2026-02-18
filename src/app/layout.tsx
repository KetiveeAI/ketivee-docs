// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { SSOAuthProvider } from "@/contexts/SSOAuthContext";
import HeaderBar from "@/components/HeaderBar";
import SideMenu from "@/components/SideMenu";
import { getSortedDocsData } from "@/lib/docs";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ketivee Docs",
  description: "Documentation for the Ketivee ecosystem.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const allDocsData = getSortedDocsData().map((doc) => ({
    id: doc.id,
    title: doc.title,
    path: `/docs/${doc.id}`,
  }));

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background-light dark:bg-background-dark`}
      >
        <SSOAuthProvider>
          <Providers>
            <HeaderBar />
            <div className="flex min-h-screen">
              <SideMenu docs={allDocsData} />
              <main className="flex-1 p-8 overflow-y-auto">{children}</main>
            </div>
          </Providers>
        </SSOAuthProvider>
      </body>
    </html>
  );
}
