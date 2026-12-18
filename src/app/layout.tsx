import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
});

export const metadata: Metadata = {
  title: "protibad.me — নাম ছাড়া, ভয় ছাড়া, চুপ থাকবো না",
  description:
    "মেয়েদের anonymous প্রতিবাদের প্ল্যাটফর্ম। নাম ছাড়া, ভয় ছাড়া — তোমার ঘটনা, তোমার প্রতিবাদ।",
  icons: { icon: "/logo.webp" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn">
      <body className={`${hindSiliguri.variable} antialiased`}>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
