import type { Metadata } from "next";
import { Onest } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { FloatingActions } from "@/components/FloatingActions";
import { Interactions } from "@/components/Interactions";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "lenis/dist/lenis.css";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});
const themeScript = `try{var t=localStorage.getItem('venture_theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){}`;

export const metadata: Metadata = {
  title: {
    default:
      "Venture Civil and Consultancy Services | Structural Audit, Design & NDT Testing",
    template: "%s | Venture Civil and Consultancy Services",
  },
  description:
    "Government Approved Structural Auditor & Consultancy Services in Pune. Structural Audits, NDT Testing, Structural Design, Architectural & Electrical Design, and Retrofitting.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Venture Civil and Consultancy Services",
    title: "Venture Civil and Consultancy Services",
    description: "Considered engineering. Lasting confidence. Structural audits, testing, design, and rehabilitation in Pune.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={onest.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
        <SmoothScrollProvider>
          <a className="skip-link" href="#page-content">
            Skip to content
          </a>
          <Navbar />
          <div id="page-content" tabIndex={-1}>{children}</div>
          <Footer />
          <FloatingActions />
          <Interactions />
        </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
