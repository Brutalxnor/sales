import type { Metadata } from "next";
import { Almarai, Inter, Noto_Naskh_Arabic, Readex_Pro } from "next/font/google"; // Changing font to Almarai
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "./provider";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { SpaceProvider } from "@/contexts/SpaceContext";
import Loader from "@/components/fantik/Loader";
import FantikNav from "@/components/fantik/FantikNav";
import MarqueeBar from "@/components/fantik/MarqueeBar";
import SpaceShell from "@/components/fantik/SpaceShell";
import SalesModal from "@/components/SalesModal";
import WhatsAppExternal from "@/components/WhatsAppExternal";

// Use Almarai font with Arabic subset support
const font = Almarai({
  subsets: ["arabic"],
  weight: ["300", "400", "700", "800"], // Including common weights
});

const inter = Inter({
  subsets: ["latin"],
});

const notoNaskhArabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
});

const readexPro = Readex_Pro({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-readex",
});

export const metadata: Metadata = {
  title:
    "Prime Softworks | AI-Powered Software Solutions & Digital Innovation Leader | Custom Dev, E-commerce, GameDev & ERP",
  description:
    "Prime Softworks leads the AI revolution with cutting-edge machine learning solutions, advanced neural networks, and innovative AI applications. Our comprehensive suite includes state-of-the-art e-commerce platforms, custom software development, digital transformation, and cloud solutions. From Egypt to global markets, we deliver next-generation AI tools, robust development solutions, and seamlessly integrated ERP systems for unparalleled business excellence.",
  keywords: [
    "artificial intelligence solutions",
    "AI development company",
    "machine learning experts",
    "neural network development",
    "AI consulting services",
    "deep learning solutions",
    "computer vision development",
    "natural language processing",
    "AI optimization",
    "predictive analytics",
    "AI-powered automation",
    "cognitive computing solutions",

    "top AI development company",
    "enterprise AI solutions",
    "AI transformation services",
    "AI software integration",
    "intelligent automation",
    "AI consulting Egypt",
    "MENA AI leaders",
    "global AI solutions provider",

    "AI development Middle East",
    "machine learning solutions Cairo",
    "digital innovation Egypt",
    "AI consulting MENA",
    "AI software development Egypt",

    "e-commerce development",
    "online marketplace solutions",
    "digital storefront development",
    "e-commerce AI integration",
    "headless commerce solutions",
    "custom shopping platforms",
    "mobile commerce development",

    "SEO optimization experts",
    "AEO solutions",
    "search engine visibility",
    "digital presence optimization",
    "content optimization",
    "technical SEO services",
    "mobile SEO optimization",

    "custom software development",
    "enterprise software",
    "SaaS solutions",
    "digital transformation",
    "automation software",
    "cloud solutions",
    "web application development",
    "backend development",
    "frontend development",
    "distributed systems",

    "ERP solutions",
    "ERP development",
    "accounting software",
    "CRM software",
    "inventory management",
    "POS systems",
    "supply chain management",
    "enterprise resource planning",

    "AI-driven tools",
    "machine learning",
    "data analytics",
    "big data solutions",
    "cybersecurity",
    "IoT solutions",
    "blockchain applications",
    "augmented reality",
    "virtual reality",
    "edge computing",

    "game development",
    "indie game development",
    "mobile game development",
    "VR game development",
    "AR experiences",
    "interactive entertainment",
    "gaming solutions",

    "healthcare software",
    "finance software",
    "manufacturing software",
    "retail software solutions",
    "logistics software",
    "construction management software",
    "education technology",
    "e-commerce solutions",

    "technology consulting",
    "IT outsourcing",
    "DevOps services",
    "cloud migration",
    "software integration",
    "API development",
    "quality assurance testing",
    "maintenance and support",

    "business automation",
    "digital solutions for enterprises",
    "data-driven insights",
    "end-to-end software solutions",
    "custom mobile apps",
    "software development Egypt",
    "MENA software solutions",

    "game design",
    "interactive media",
    "digital art and animation",
    "multimedia solutions",
    "creative technology",

    "top software development companies",
    "best ERP software 2025",
    "affordable software solutions",
    "technology solutions Egypt",
    "digital transformation Egypt",
    "Prime Softworks MENA",
    "custom software Cairo",
    "enterprise software global",
    "innovative technology solutions",
  ],
  openGraph: {
       title: "Prime Softworks | Digital Design & Development",
       description: "Prime Softworks leads the AI revolution with cutting-edge machine learning solutions...",
       url: "https://primesoftworks.com",
       images: ["https://primesoftworks.com/PS_logo.png"],
  },
  twitter: {
      card: "summary_large_image",
      title: "Prime Softworks | Digital Design & Development",
      description: "Prime Softworks leads the AI revolution with cutting-edge machine learning solutions...",
      images: ["https://primesoftworks.com/PS_logo.png"],
  },
  icons: {
      icon: "/icons/psw logo-11.png",
      apple: "/icons/psw logo-11.png",
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${font.className} ${notoNaskhArabic.variable} ${readexPro.variable} bg-[#030308] text-white antialiased`}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NHVP8P8M"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider>
            <SpaceProvider>
              <Loader />
              <FantikNav />
              <MarqueeBar />
              <SpaceShell>{children}</SpaceShell>
              <SalesModal />
              <WhatsAppExternal />
            </SpaceProvider>
          </LanguageProvider>
        </ThemeProvider>
        
        {/* Scripts from User Request */}
        <Script id="gtm-head" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-NHVP8P8M');
          `}
        </Script>

        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Prime Softworks",
              url: "https://primesoftworks.com",
              logo: "https://primesoftworks.com/PS_logo.png",
              sameAs: ["https://x.com/brutalxnor"],
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+201150618507",
                  contactType: "Resposnible Staff",
                  areaServed: ["EG", "MENA", "US", "Global", "EU"],
                  availableLanguage: ["English", "Arabic"],
                },
              ],
              description:
                "Prime Softworks leads in AI and machine learning, delivering web apps, e-commerce platforms, cloud solutions, digital transformation, game dev, IoT, and enterprise ERP worldwide for businesses worldwide.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Fustat City",
                addressLocality: "Cairo",
                addressRegion: "EG",
                postalCode: "17411",
                addressCountry: "EG",
              },
            }),
          }}
        />
        <Script
          src="https://techbehemoths.com/scripts/embedded/awards.js"
          strategy="lazyOnload"
        />

        <Script id="hotjar" strategy="afterInteractive">
          {`
        (function(h,o,t,j,a,r){
          h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
          h._hjSettings={hjid:6606483,hjsv:6};
          a=o.getElementsByTagName('head')[0];
          r=o.createElement('script');r.async=1;
          r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
          a.appendChild(r);
        })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
      `}
        </Script>

        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "uzcj0bdnzh");
          `}
        </Script>

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17171136875"
          strategy="afterInteractive"
        />
        <Script id="google-ads-config" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17171136875');
          `}
        </Script>
      </body>
    </html>
  );
}
