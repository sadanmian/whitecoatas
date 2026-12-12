import "./globals.css";

// Redacto consent / cookie script, loaded on every page.
const REDACTO_SCRIPT_SRC =
  "https://cdn.redacto.tech/dist/redacto.min.js" +
  "?domain=https://staging.whitecoatas.in" +
  "&organisation_uuid=2423866f-8307-4278-8c36-e9c3ad2dbe1e" +
  "&workspace_uuid=7b62fb27-24fb-46e0-86b4-74eff90558e9";

export const metadata = {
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
    url: "https://whitecoatas.com",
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
  themeColor: "#2563eb",
};

export default function RootLayout({ children }) {
  return (
    // The Redacto script can run before React hydrates. It writes its --cc-*
    // theme variables onto <html> and adds redacto-icon--* classes to <body>.
    // suppressHydrationWarning tells React to accept those attribute
    // differences on these two elements only, not on their children.
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="true"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Varela+Round&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://cdn.redacto.tech" />
        <script async src={REDACTO_SCRIPT_SRC} />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className="antialiased"
        style={{ fontFamily: "'Varela Round', sans-serif" }}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
