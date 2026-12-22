import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = { // Metadatos de la aplicacion
  title: "PocketFlow- Gestión de gastos y deudas.",
  description: "¡Controla tu finanzas personales y de tu grupo de amigos con PocketFlow!",
  manifest: "./manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "PocketFlow",
  },
};

export const viewport: Viewport = { //adaptamos el viewport a iphone que es donde mayormentle usare la app
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    viewportFit: "cover",
    themeColor: "#09090b",
    colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans pb-[calc(5rem+env(safe-area-inset-bottom))] 
      md:pb-8 pt-[env(safe-area-inset-top)] selection:bg-emerald-500/30 selection:text-emerald-300 antialiased">
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-4 md:py-6">
          {children}</main>
      </body>
    </html>
  );
}
