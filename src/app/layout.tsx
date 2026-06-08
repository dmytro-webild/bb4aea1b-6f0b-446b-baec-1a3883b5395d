import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'DigitalPro - Premium Landing Page Template for Gumroad',
  description: 'Discover DigitalPro, a high-converting, modern, and minimalist landing page template designed for Gumroad sellers. Showcase your digital products with stunning visuals and smooth animations.',
  keywords: ["digital product, landing page, template, gumroad, high-converting, premium, modern, minimalist, UI/UX, SaaS"],
  openGraph: {
    "title": "DigitalPro - Premium Landing Page Template",
    "description": "Elevate your Gumroad sales with DigitalPro, a sleek and conversion-optimized landing page template.",
    "url": "https://www.digitalpro.com",
    "siteName": "DigitalPro",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg",
        "alt": "Digital Product Landing Page Template"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "DigitalPro - Premium Landing Page Template",
    "description": "Elevate your Gumroad sales with DigitalPro, a sleek and conversion-optimized landing page template.",
    "images": [
      "http://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
