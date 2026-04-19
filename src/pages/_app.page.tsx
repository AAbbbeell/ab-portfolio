import type { AppProps } from "next/app";
import AppProviders from "@/components/AppProviders";
import "@/index.css";
import "@/animations.css";

export default function PortfolioApp({ Component, pageProps }: AppProps) {
  return (
    <AppProviders>
      <Component {...pageProps} />
    </AppProviders>
  );
}
