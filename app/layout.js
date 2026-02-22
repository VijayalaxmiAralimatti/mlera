import "./globals.css";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://mlera.vercel.app"
  ),
  title: "MLera — Machine Learning, Taught as a Clear Guided Path",
  description:
    "MLera structures ML learning into short paths, interactive practice, and a built-in lexicon so beginners become confident builders faster.",
  keywords: [
    "machine learning",
    "ML education",
    "structured learning",
    "ML platform",
    "learn ML",
    "MLera",
  ],
  openGraph: {
    title: "MLera — Machine Learning, Taught as a Clear Guided Path",
    description:
      "MLera structures ML learning into short paths, interactive practice, and a built-in lexicon so beginners become confident builders faster.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "MLera — Machine Learning, Taught as a Clear Guided Path",
    description:
      "MLera structures ML learning into short paths, interactive practice, and a built-in lexicon so beginners become confident builders faster.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
