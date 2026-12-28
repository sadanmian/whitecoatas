import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import MicroInteractions from "@/components/site/MicroInteractions";

// Display face. Variable font with its optical-size axis, as the reference loads it
// (opsz 12..96). The reference uses weights 600 to 800 of the weight axis.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-bricolage",
});

// Text face.
const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-instrument",
});

// Redacto consent / cookie script, loaded on every page. Redacto's install guide asks for it
// at the top of <head>, above every other script, and not async: it has to run before any
// tag that could set a cookie, so it can hold those tags until the visitor chooses.
const REDACTO_SCRIPT_SRC =
  "https://cdn.redacto.tech/dist/redacto.min.js" +
  "?domain=https://staging.whitecoatas.in" +
  "&organisation_uuid=2423866f-8307-4278-8c36-e9c3ad2dbe1e" +
  "&workspace_uuid=7b62fb27-24fb-46e0-86b4-74eff90558e9";

export const metadata = {
  metadataBase: new URL("https://whitecoatas.in"),
  title: "WhiteCoatAs - Your Gateway to Global Medical Education",
  description:
    "Trusted partner for affordable, quality MBBS abroad. Expert guidance for medical education in Russia, Georgia, Kazakhstan, and more. Start your doctor journey today!",
  keywords:
    "MBBS abroad, medical education, study medicine abroad, MBBS in Russia, MBBS in Georgia, medical university, WhiteCoatAs",
  authors: [{ name: "WhiteCoatAs" }],
  creator: "WhiteCoatAs",
  publisher: "WhiteCoatAs",
  robots: "index, follow",
  openGraph: {
    title: "WhiteCoatAs - Your Gateway to Global Medical Education",
    description:
      "Trusted partner for affordable, quality MBBS abroad. Expert guidance for medical education worldwide.",
    url: "https://whitecoatas.in",
    siteName: "WhiteCoatAs",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "WhiteCoatAs - Your Gateway to Global Medical Education",
    description:
      "Trusted partner for affordable, quality MBBS abroad. Expert guidance for medical education worldwide.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1B4DBE",
};

// Content hash of public/design.css, added to its URL so a browser never keeps an old copy
// after the file changes. Read at render time (build time for these static pages).
function designCssVersion() {
  try {
    const css = readFileSync(path.join(process.cwd(), "public", "design.css"));
    return createHash("sha256").update(css).digest("hex").slice(0, 10);
  } catch {
    return "1";
  }
}

export default function RootLayout({ children }) {
  const cssVersion = designCssVersion();
  return (
    // The Redacto script can run before React hydrates. It writes its --cc-*
    // theme variables onto <html> and adds redacto-icon--* classes to <body>.
    // suppressHydrationWarning tells React to accept those attribute
    // differences on these two elements only, not on their children.
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* eslint-disable-next-line @next/next/no-sync-scripts -- must block, see REDACTO_SCRIPT_SRC */}
        <script src={REDACTO_SCRIPT_SRC} />
        {/* The design stylesheet is a static file on purpose: see the note at its top. */}
        <link rel="stylesheet" href={`/design.css?v=${cssVersion}`} />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body suppressHydrationWarning>
        <div
          className="d-root"
          id="top"
          style={{
            fontFamily:
              "var(--font-instrument), system-ui, -apple-system, 'Segoe UI', sans-serif",
            color: "#0B1640",
            background: "#fff",
            WebkitFontSmoothing: "antialiased",
          }}
        >
          {children}
          <MicroInteractions />
        </div>
      </body>
    </html>
  );
}
