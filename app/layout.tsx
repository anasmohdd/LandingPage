import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import ResponsiveNav from "@/components/Home/Navbar/ResponsiveNav";

const font = Roboto({
  weight:['100','200','300','400','500','600','700','800','900'],
  subsets:['latin']
})


export const metadata: Metadata = {
  title: "Blackcoffer | Landing Page",
  description: "Blackcoffer Landing Page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${font.className} antialiased bg-[#000000]`}>
          <ResponsiveNav />
        {children}
      </body>
    </html>
  );
}
