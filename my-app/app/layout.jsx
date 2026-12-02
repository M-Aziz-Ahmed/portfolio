import localFont from "next/font/local";
import NavBar from "@/components/navbar/NavBar";
import Footer from "@/components/footer/Footer";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata = {
  title: "Syed Muhammad Aziz Ahmed — Full-Stack Developer",
  description:
    "Full-stack web developer specialising in React, Next.js and Django. Building fast, accessible and user-friendly web applications since 2018.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden bg-slate-950 font-sans text-slate-100 antialiased">
        <NavBar />
        <main className="pt-16 print:pt-0">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
