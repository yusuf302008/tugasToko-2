import type { Metadata } from "next";
import { Geist, Geist_Mono, Figtree } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";

// 🔥 TAMBAHAN INI
import { TooltipProvider } from "@/components/ui/tooltip";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TokoKeren",
  description: "Modern Web App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        figtree.variable
      )}
    >
      <body className="min-h-full flex flex-col bg-background">
        
        {/* 🔥 INI KUNCINYA */}
        <TooltipProvider delayDuration={0}>
          {children}
        </TooltipProvider>

        {/* 🔥 TOASTER */}
        <Toaster
          position="top-right"
          expand
          richColors
          closeButton
          duration={3500}
          toastOptions={{
            className:
              "rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xl backdrop-blur-xl bg-white/80 dark:bg-zinc-900/80 text-foreground",
          }}
        />
      </body>
    </html>
  );
}