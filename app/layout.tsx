import type { Metadata } from "next";
import localFont from "next/font/local";
import StructuredData from "@/components/StructuredData";
import "./globals.css";

/*
 * Self-hosted rather than next/font/google, deliberately.
 *
 * next/font/google downloads from Google on every build. Under Turbopack a
 * font URL carrying & parameters gets split at those characters, and the build
 * dies with "Module not found: @vercel/turbopack-next/internal/font/google/font"
 * while the real fetch error is only a warning. It is non-deterministic: the
 * same commit builds or fails depending on what Google answers. Patched in
 * Next 16.4.3, but self-hosting removes the network from the build entirely,
 * which is the better property to have.
 *
 * These are the latin-subset variable files straight from fonts.gstatic.com.
 * See app/fonts/README.md to refresh them.
 */

// Archivo carries a width axis, which is what makes the display type expanded
// rather than merely large.
const archivo = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
});

const instrument = localFont({
  src: "./fonts/instrument-sans.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
});

const chivoMono = localFont({
  src: "./fonts/chivo-mono.woff2",
  variable: "--font-chivo",
  weight: "100 900",
  display: "swap",
});

const DESCRIPTION =
  "David Pears is a hands-on engineering leader in Stockholm. Co-founder and CTO at NaviSavi, leading front-end and React Native development across four products.";

export const metadata: Metadata = {
  metadataBase: new URL("https://davidpears.com"),
  title: {
    default: "David Pears · CTO and React Native developer, Stockholm",
    template: "%s · David Pears",
  },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: "David Pears · CTO and React Native developer, Stockholm",
    description: DESCRIPTION,
    url: "/",
    siteName: "David Pears",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "David Pears · CTO and React Native developer, Stockholm",
    description: DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrument.variable} ${chivoMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
        <StructuredData />
      </body>
    </html>
  );
}
