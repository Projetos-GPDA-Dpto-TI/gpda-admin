import { LayoutAppProps } from "next/app";

import "@styles/globals.css";
import Default from "@global-layouts/Default";
import QueryClientProvider from "@global-libs/react-query";
import "@fonts/roboto/font-faces.css";

export default function App({ Component, pageProps }: LayoutAppProps) {
  const Layout = Component.Layout ?? Default;

  return (
    <QueryClientProvider dehydratedState={pageProps.dehydratedState}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </QueryClientProvider>
  );
}
