import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FitnessPro - Application d'Entraînement Premium",
  description: "Application de fitness premium pour suivi d'entraînement personnel avec programme sur 4 mois",
  keywords: ["fitness", "entraînement", "sport", "musculation", "mobilité"],
  authors: [{ name: "FitnessPro Team" }],
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#5B21B6",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="h-full">
      <body className={`${inter.className} h-full bg-background text-text-primary antialiased`}>
        <div className="min-h-screen flex flex-col">
          <Navigation />
          <main className="flex-1">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
