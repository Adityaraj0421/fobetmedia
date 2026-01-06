import type { Metadata } from "next";
import Toast from "@/components/Toast";
import SplashScreen from "@/components/SplashScreen";
import BottomNav from "@/components/BottomNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fobet Media | Systematized Growth",
  description: "We turn content into capital. Scaling influencers through systems & automation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-black text-white selection:bg-ig-purple selection:text-white pb-20 md:pb-0">
        <SplashScreen />
        <Toast />
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
