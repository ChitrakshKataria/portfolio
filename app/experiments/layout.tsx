import type { Metadata } from "next";
import "../globals.css";
import { siteConfig } from "@/lib/siteConfig";


export const metadata: Metadata = {
  title:  siteConfig.title,
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html>
      <head>
        <meta name="google-site-verification" content="ZvDzI5IE0v0iHi5vRPdjWDgG-P3kXItMA-rizdnczxo" />
      </head>
        <body>
            <div className="grid min-h-screen w-full grid-cols-[repeat(auto-fit,minmax(min(100%,280px),360px))] auto-rows-min content-center justify-center gap-6 p-6 [&>*]:rounded-xl [&>*]:border [&>*]:border-[var(--muted) [&>*]:p-3">{ children }</div>            
        </body>
    </html>

  );
}
