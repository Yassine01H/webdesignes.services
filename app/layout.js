import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  title: "webdesignes.services",
  description: "Moderne Websites – klar, schnell und schön.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="de" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#0a1628]">{children}</body>
    </html>
  );
}