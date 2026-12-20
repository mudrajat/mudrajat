import "./fonts.css";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-en",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={plusJakarta.variable} suppressHydrationWarning>
      <body className="light" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
