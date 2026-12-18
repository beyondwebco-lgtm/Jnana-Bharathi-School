import type { Metadata } from "next";
import { Inter, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageTransition } from "@/components/layout/PageTransition";
import { FloatingContactActions } from "@/components/layout/FloatingContactActions";
import { getSchoolStructuredData } from "@/lib/seo";
import { siteConfig } from "@/config/site";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  ...(siteConfig.domain.confirmedOrigin
    ? { metadataBase: new URL(siteConfig.domain.confirmedOrigin) }
    : {}),
  title: {
    default:
      "Jnana Bharathi School Kalyandurg | Educational Excellence Since 1990",
    template: "%s | Jnana Bharathi School, Kalyandurg",
  },
  description:
    "Jnana Bharathi Institutions, Kalyandurg, provides quality education since 1990, IIT-JEE Foundation coaching, digital classrooms, robotics, AI, NCC, hostel and transportation facilities.",
  authors: [{ name: siteConfig.institutionName }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schoolSchema = getSchoolStructuredData();

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${inter.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-charcoal-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolSchema) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-gold-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-950"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter />
        <FloatingContactActions />
      </body>
    </html>
  );
}
