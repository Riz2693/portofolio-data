import "./globals.css";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Navbar from "../components/Navbar";
import { ThemeProvider } from "../components/ThemeProvider";
import { LanguageProvider } from "../i18n";

const jakarta = Plus_Jakarta_Sans( {
  subsets: [ "latin" ],
  variable: "--font-jakarta",
  display: "swap",
} );

const jetbrains = JetBrains_Mono( {
  subsets: [ "latin" ],
  variable: "--font-jetbrains",
  display: "swap",
} );

export const metadata = {
  title: "Muhammad Faris Akbar — Data & AI Engineer Portfolio",
  description:
    "Portfolio Muhammad Faris Akbar: Data Engineering pipelines, Machine Learning & Deep Learning models, BI dashboards, dan publikasi ilmiah (IEEE & SINTA).",
};

export default function RootLayout ( { children } )
{
  return (
    <html
      lang="id"
      className={ `${ jakarta.variable } ${ jetbrains.variable }` }
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-slate-50 text-slate-900 antialiased selection:bg-blue-700 selection:text-white dark:bg-slate-950 dark:text-slate-100 dark:selection:bg-blue-500 dark:selection:text-slate-950">
        <ThemeProvider>
          <LanguageProvider>
            <Navbar />
            { children }
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
