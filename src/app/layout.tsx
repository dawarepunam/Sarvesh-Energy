import { Suspense } from "react";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import {
  BackToTop,
  Footer,
  Header,
  PublicFooterSlot,
  PublicHeaderSlot,
  getGlobalSettings,
} from "@/modules/layout";
import { resolveStrapiMediaUrl } from "@/lib/strapi-media";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { data: settings } = await getGlobalSettings();
  const seo = settings?.defaultSeo;
  const ogImageUrl = resolveStrapiMediaUrl(seo?.ogImage, "large");

  return {
    title: {
      default: seo?.metaTitle || settings?.siteName || "Sarvesh Energy",
      template: `%s | ${settings?.siteName || "Sarvesh Energy"}`,
    },
    description:
      seo?.metaDescription ||
      settings?.footerDescription ||
      "Sarvesh Energy — Corporate Renewable Energy Platform",
    keywords: seo?.keywords || undefined,
    openGraph: {
      title: seo?.ogTitle || seo?.metaTitle || settings?.siteName || "Sarvesh Energy",
      description: seo?.ogDescription || seo?.metaDescription || undefined,
      type: "website",
      images: ogImageUrl ? [{ url: ogImageUrl }] : undefined,
    },
  };
}

async function GlobalHeader() {
  const { data: settings } = await getGlobalSettings();
  return <Header settings={settings} />;
}

async function GlobalFooter() {
  const { data: settings } = await getGlobalSettings();
  return <Footer settings={settings} />;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#faf9f6] text-[#0f1412]">
        <Suspense
          fallback={
            <>
              <header className="fixed top-0 left-0 right-0 z-50 h-[var(--header-height)] border-b border-[#e1ba68]/15 bg-[#061610]" />
              <div className="h-[var(--header-height)] shrink-0" aria-hidden="true" />
            </>
          }
        >
          <PublicHeaderSlot>
            <GlobalHeader />
          </PublicHeaderSlot>
        </Suspense>
        <main className="flex-1">{children}</main>
        <Suspense fallback={<footer className="h-48 bg-[#061610]" />}>
          <PublicFooterSlot>
            <GlobalFooter />
            <BackToTop />
          </PublicFooterSlot>
        </Suspense>
      </body>
    </html>
  );
}
