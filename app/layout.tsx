import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import MobileSidebar from "@/components/MobileSidebar";
import { Sidebar } from "@/components/sidebar";
import Footer from "@/components/footer";
import { Toaster } from "@/components/ui/toaster";
import InteractiveBackground from "@/components/dotbg";

import localFont from "next/font/local";

export const metadata: Metadata = {
  title: "Vignan's Hackfest",
  description: "Vignan's Hackfest is a flagship event of Vignan Institute of Technology and Science.",
  keywords: "hackathon, VGNT, Vignan, coding, programming, tech, Hackfest",
  openGraph: {
    title: "Vignan's Hackfest - VGNT Hackathon",
    description:
      "Vignan's Hackfest is the Vignan Institute of Technology and Science's student-run hackathon, which centers on bringing developers and problem solvers from different foundations together and enables them to develop projects that can bring out an impact.",
    url: "https://hackfest.vignanits.ac.in",
    images:
      "https://res.cloudinary.com/dlsqbiwug/image/upload/v1736876616/Frame_463_zdbkgu.png",
    siteName: "Vignan's Hackfest - VGNT Hackathon",
    locale: "en_US",
    type: "website",
  },
};

const gotham = localFont({
  src: [
    {
      path: "../public/fonts/Gotham-Bold.otf",
      weight: "bold",
    },
    {
      path: "../public/fonts/Gotham-Medium.otf",
      weight: "500",
    },
    {
      path: "../public/fonts/Gotham-Black.otf",
      weight: "900",
    },
    {
      path: "../public/fonts/Gotham-Light.otf",
      weight: "300",
    },
    {
      path: "../public/fonts/Gotham-Book.otf",
      weight: "normal",
    },
  ],
  variable: "--font-gotham",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${gotham.variable} font-sans`}>
      <head>
        <Script
          strategy="afterInteractive"
          async src="https://www.googletagmanager.com/gtag/js?id=G-D5XZGC6M0J"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-D5XZGC6M0J');
          `}
        </Script>
      </head>
      <body>
        <InteractiveBackground>
          {/* <Sidebar /> */}
          <div className="sm:block hidden">
            <Sidebar />
          </div>
          <div className="sm:hidden">
            <MobileSidebar />
          </div>
          {children}
          <Footer />
          <Toaster />
        </InteractiveBackground>
      </body>
    </html>
  );
}
