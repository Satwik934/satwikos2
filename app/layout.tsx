
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SatwikOS — Satwik934",
  description:
    "An interactive developer universe, built by Satwik934.",

  openGraph: {
    title: "SatwikOS",
    description: "Explore the code universe of Satwik934.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const saved = localStorage.getItem(
                  'satwikos-theme'
                );

                document.documentElement.dataset.theme =
                  saved === 'dark' ? 'dark' : 'light';
              } catch {
                document.documentElement.dataset.theme =
                  'light';
              }
            `,
          }}
        />
      </head>

      <body>{children}</body>
    </html>
  );
}
