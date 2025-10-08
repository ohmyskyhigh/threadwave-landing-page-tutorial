import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import Script from "next/script";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ThreadWave",
  description: "Schedule replies and posts at the right time, to the right communities",
  twitter: {
    card: "summary_large_image",
    title: "ThreadWave",
    description: "Schedule replies and posts at the right time, to the right communities",
    creator: "@_rain_miao_",
    images: ["https://threadwave-public-1301723301.cos.accelerate.myqcloud.com/threadwave-x-card.png"], // You'll need to add this image to your public folder
  },
  openGraph: {
    title: "ThreadWave",
    description: "Schedule replies and posts at the right time, to the right communities",
    images: ["https://threadwave-public-1301723301.cos.accelerate.myqcloud.com/threadwave-x-card.png"], // You'll need to add this image to your public folder
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-7JETH8TB4E"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-7JETH8TB4E');
          `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
