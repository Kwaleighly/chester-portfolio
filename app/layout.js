import { Poppins, Playfair_Display, Yuji_Boku, Anton } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["500", "600"],
  variable: "--font-playfair",
});
// Brush-style Japanese font for the kanji name
const brush = Yuji_Boku({
  weight: "400",
  preload: false,
  variable: "--font-brush",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

export const metadata = {
  title: "Chester Dela Cruz — Portfolio",
  description: "Portfolio of Chester Jamir D. Dela Cruz, front-end and mobile developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable} ${brush.variable} ${anton.variable}`}>
      <body>{children}</body>
    </html>
  );
}
