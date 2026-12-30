import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { LangProvider } from "@/components/lang-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Nav } from "@/components/nav";
import { DICTIONARIES, PROFILE } from "@/lib/content";
import "./globals.css";

// Una sola familia variable: el eje de anchura da la letra estrecha de cartel.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  display: "swap",
  variable: "--font-bricolage",
});

// Sin dominio propio configurado, vale el de producción que da Vercel.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercel ? `https://${vercel}` : "http://localhost:3000");
const es = DICTIONARIES.es;

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: es.meta.title,
  description: es.meta.description,
  applicationName: PROFILE.name,
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  creator: PROFILE.name,
  keywords: [
    "Ian Monfil",
    "desarrollador fullstack",
    "fullstack developer",
    "React",
    "Next.js",
    "TypeScript",
    "Supabase",
    "Barcelona",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    alternateLocale: ["en_GB"],
    url: "/",
    siteName: PROFILE.name,
    title: es.meta.title,
    description: es.meta.description,
  },
  twitter: {
    card: "summary_large_image",
    title: es.meta.title,
    description: es.meta.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={bricolage.variable}>
      <body>
        <LangProvider>
          <SmoothScroll />
          <Nav />
          <main id="main">{children}</main>
        </LangProvider>
      </body>
    </html>
  );
}
