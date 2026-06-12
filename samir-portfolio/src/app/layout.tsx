import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohamed Samir Hedhli — Electrical Engineer · Robotics · AI",
  description:
    "Portfolio of Mohamed Samir Hedhli, an electrical engineer specialising in automation, robotics, embedded systems and AI. Builder of the autonomous AI assistant robot 'Hey Mimi' (ROS2 · YOLO · Raspberry Pi).",
  keywords: [
    "Mohamed Samir Hedhli",
    "Electrical Engineer",
    "Robotics",
    "ROS2",
    "Embedded Systems",
    "Computer Vision",
    "Automation",
    "Tunisia",
  ],
  authors: [{ name: "Mohamed Samir Hedhli" }],
  openGraph: {
    title: "Mohamed Samir Hedhli — Robotics & AI Engineer",
    description:
      "Automation · Robotics · Embedded Systems · AI. Builder of the 'Hey Mimi' autonomous assistant robot.",
    type: "profile",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${plexMono.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
