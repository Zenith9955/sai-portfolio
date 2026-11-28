import "./globals.css";
import { Anton, Archivo, Cormorant_Garamond } from "next/font/google";
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--display" });
const archivo = Archivo({ subsets: ["latin"], variable: "--body" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "600"], style: ["normal", "italic"], variable: "--serif" });
export const metadata = { title: "Sai Raj — Software Developer", description: "Full stack developer and technology consultant based in Noida." };
export default function RootLayout({ children }) {
  return <html lang="en"><body className={`${anton.variable} ${archivo.variable} ${cormorant.variable}`}>{children}</body></html>;
}
