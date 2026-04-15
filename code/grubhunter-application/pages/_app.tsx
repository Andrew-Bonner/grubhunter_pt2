import type { AppProps } from "next/app";
import "../styles/globals.css";
import "../styles/layout.css";
import Layout from "../components/layout";
import { SessionProvider } from "next-auth/react";

export default function App({ Component, pageProps }: AppProps) {
  const { session, ...restPageProps } = pageProps;
  return (
    <SessionProvider session={session}>
      <Layout>
        <Component {...restPageProps} />
      </Layout>
    </SessionProvider>
  );
}