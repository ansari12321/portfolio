import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hasamuddin Ansari - Software Developer",
  description: "Portfolio of Hasamuddin Ansari, a Software Developer, Backend Developer, and Data Analyst building scalable backend systems and data-driven solutions.",
  keywords: ["Software Developer", "Backend Developer", "Data Analyst", "Python", "Django", "Hasamuddin Ansari"],
  authors: [{ name: "Hasamuddin Ansari" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={`${inter.variable} antialiased min-h-screen bg-background text-foreground selection:bg-zinc-300 selection:text-black dark:selection:bg-zinc-700 dark:selection:text-white`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
