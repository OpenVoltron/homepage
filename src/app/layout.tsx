import type { Metadata } from "next";
import { PreferencesProvider } from "@/components/preferences";
import { Header, Footer } from "@/components/site-shell";
import { asset } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "OpenVoltron — Embodied Intelligence, Composed", template: "%s · OpenVoltron" },
  description:
    "Voltron coordinates Brain, specialist agents and Memory through an embodied harness for collaborative robot tasks. A project by BIGSCity AI.",
  icons: { icon: asset("/favicon.svg") },
  openGraph: {
    title: "OpenVoltron",
    description: "Embodied intelligence, composed.",
    type: "website",
  },
};

const initializePreferences = `(()=>{try{const l=localStorage.getItem('voltron-language');document.documentElement.lang=l==='zh'?'zh':'en';const t=localStorage.getItem('voltron-theme');document.documentElement.dataset.theme=t==='dark'||t==='light'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch{document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializePreferences }} />
      </head>
      <body>
        <PreferencesProvider>
          <Header />
          {children}
          <Footer />
        </PreferencesProvider>
      </body>
    </html>
  );
}
