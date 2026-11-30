import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Nabila aiennr hidayah/lalaa | Portofolio",
  description: "Portofolio Nabila iennur hidayah/lalaa, siswa SMK calon Junior Web Developer di kelas industri UBIG",
};


export default function RootLayout({ children }) {
  return (
    <html
      // di dalam return,pada tag <html>
lang="id"
>
      <body className="min-h-full flex flex-col bg-latar text-gray-800">{children}</body>
    </html >
  );
}
