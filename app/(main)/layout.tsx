import type { Metadata } from "next";
import "../globals.css";
import SideNav from '@/components/site/ClientSideNav'
import { siteConfig } from "@/lib/siteConfig";
import ClientFooter from "@/components/site/ClientFooter"
import ClientSeperator from "@/components/site/ClientSeperator";


export const metadata: Metadata = {
  title:  siteConfig.title,
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="ZvDzI5IE0v0iHi5vRPdjWDgG-P3kXItMA-rizdnczxo" />
      </head>
      <body>
        <main className="min-h-screen flex items-center justify-center px-5 py-10 sm:px-8">
          <div className="flex w-full max-w-[850px] flex-col gap-10 sm:flex-row sm:items-center sm:gap-16 lg:gap-24 sm:has-data-centered:grid sm:has-data-centered:max-w-none sm:has-data-centered:grid-cols-[minmax(7rem,1fr)_minmax(0,850px)_minmax(7rem,1fr)] sm:has-data-centered:gap-6 lg:has-data-centered:gap-12 sm:has-data-centered:[&>nav]:justify-self-end">
            <SideNav />

            <div className="w-full min-w-0 max-w-[600px] text-center has-data-centered:max-w-[850px]">
              { children }
              <ClientSeperator />
              <ClientFooter />
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
