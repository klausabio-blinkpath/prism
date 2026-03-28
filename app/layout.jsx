import "./globals.css";

export const metadata = {
  title: "Prism — Moodboard Prompt Generator",
  description: "Answer 5 quick questions about a healthcare brand and get a ready-to-use prompt for AI image generation or a Midjourney brief.",
  metadataBase: new URL("https://prism-six-bice.vercel.app"),
  openGraph: {
    title: "Prism — Moodboard Prompt Generator",
    description: "Answer 5 quick questions about a healthcare brand and get a ready-to-use prompt for AI image generation.",
    url: "https://prism-six-bice.vercel.app",
    siteName: "Prism",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Prism — Moodboard Prompt Generator by Atomic Health",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prism — Moodboard Prompt Generator",
    description: "Answer 5 quick questions about a healthcare brand and get a ready-to-use prompt for AI image generation.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
        <link href="https://cdn.jsdelivr.net/npm/geist@1.3.1/dist/fonts/geist-sans/style.min.css" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
