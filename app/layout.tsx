import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import FloatingContact from "./components/FloatingContact";
import Navbar from "./components/Navbar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Sandika Sathsara",
  description: "UI UX Researcher | Product Designer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-(family-name:--font-poppins)">
        <Navbar />
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}