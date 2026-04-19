import type { AppProps } from "next/app";
import AppProviders from "@/components/AppProviders";
import "@/index.css";
import "@/animations.css";
import Script from "next/script";

export default function PortfolioApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Script
        async
        strategy="afterInteractive"
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4607188009357406"
        crossOrigin="anonymous"
      />
      <AppProviders>
        <Component {...pageProps} />
      </AppProviders>
    </>
  );
}
