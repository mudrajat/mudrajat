import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import { getSearchIndex, getSettings } from "../lib/content";
import { LocaleProvider } from "../components/Locale";
import { Navigation } from "../components/Nav";
import { Footer } from "../components/Footer";
import { Motion } from "../components/Motion";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-en",
  display: "swap",
});

export const metadata = {
  title: {
    default: "مؤسسة مُدرجات للتنمية | Mudrajat Foundation",
    template: "%s | مُدرجات",
  },
  description:
    "مؤسسة مُدرجات للتنمية — نلتقي حول احتياجات المجتمع، ونفتح أبوابًا للتعلّم والعمل والمشاركة في بناء مستقبل أفضل.",
};

export default async function Layout({ children }) {
  const [settings, searchIndex] = await Promise.all([getSettings(), getSearchIndex()]);

  const navSettings = {
    brand: settings.brand,
    brandEn: settings.brandEn,
    organization: settings.organization,
    organizationEn: settings.organizationEn,
    socials: settings.socials || [],
  };

  const footerSettings = {
    organization: settings.organization,
    organizationEn: settings.organizationEn,
    footer: settings.footer,
    footerEn: settings.footerEn,
    socials: settings.socials || [],
  };

  return (
    <html lang="ar" dir="rtl" className={plusJakarta.variable}>
      <body className="light">
        <LocaleProvider>
          <Navigation settings={navSettings} searchIndex={searchIndex} />
          <main id="content" tabIndex="-1">
            <div className="wrap">{children}</div>
          </main>
          <Footer settings={footerSettings} />
          <Motion />
        </LocaleProvider>
      </body>
    </html>
  );
}
