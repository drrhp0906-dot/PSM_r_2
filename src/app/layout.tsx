import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PSM Exam Companion — Saurashtra University MBBS",
  description:
    "First-read theory, mark-wise QnA bank, answer maps for every question and MCQ/viva practice for MBBS Preventive & Social Medicine (Saurashtra University), based on K Park 27e. Local-first with browser + SQLite backup.",
  keywords: ["PSM", "Community Medicine", "MBBS", "Saurashtra University", "K Park", "exam prep"],
  authors: [{ name: "PSM Companion" }],
};

// Apply saved theme before paint to avoid a flash.
const themeScript = `try{if(localStorage.getItem('psm-theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
