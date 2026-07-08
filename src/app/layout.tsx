import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Organic Baby Food",
  description: "Yummy organic baby food + kids snacks made simple, with wholesome ingredients to encourage making good food fun at every mealtime.",
  icons: {
    icon: [
      { url: "/seo/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/seo/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/seo/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Adobe Typekit — ff-ernestine-pro (body) + ruddy (headings) */}
        <link rel="stylesheet" href="https://use.typekit.net/vfh4kih.css" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
