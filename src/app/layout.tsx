import "@/styles/globals.css";
import "@/styles/grid.css";

import { type Metadata } from "next";
import { Space_Mono } from "next/font/google";
import { pageMetadata, siteName, siteUrl } from "@/lib/metadata";
import { Header } from "./components/header";

export const metadata: Metadata = {
  ...pageMetadata({
    title: siteName,
    description:
      "YiMing Han, senior software architect and independent consultant.",
    path: "/",
  }),
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s | ${siteName}` },
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const font = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={font.className}>
      <head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
      </head>
      <body className="relative flex min-h-dvh flex-col bg-white text-slate-800 dark:bg-stone-800 dark:text-stone-200">
        <Header />
        <main className="flex w-full flex-1 flex-col items-start overflow-x-clip">
          <hr className="w-full dark:hidden"></hr>

          <div className="flex w-full flex-col justify-center gap-6 px-5 py-5 pb-16 leading-6 sm:gap-[1.25rem] sm:px-[2.5rem] sm:py-[1.25rem] sm:pb-12 sm:leading-relaxed">
            {children}
          </div>
          {/* <div className="ggrid pointer-events-none top-0 opacity-0 dark:opacity-5"></div> */}
        </main>
      </body>
    </html>
  );
}
