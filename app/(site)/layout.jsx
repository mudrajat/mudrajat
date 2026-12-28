import "../globals.css";
import { getMenus, getSearchIndex, getSettings, getUiOverrides } from "../../lib/content";
import { LocaleProvider } from "../../components/Locale";
import { Navigation } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { Motion } from "../../components/Motion";
import { EditorBar } from "../../components/EditorBar";

export async function generateMetadata() {
  const settings = await getSettings();
  const brand = settings.brand || "مُدرجات للتنمية";
  return {
    title: {
      default: settings.seoTitle || "مؤسسة مُدرجات للتنمية | Mudarajat Development Foundation",
      template: `%s | ${brand}`,
    },
    description:
      settings.seoDescription ||
      "مؤسسة مُدرجات للتنمية — مؤسسة تنموية يمنية غير ربحية ومستقلة تسعى للإسهام في التغيير الإيجابي عبر تنمية مستدامة تقودها مجتمعات مُمكّنة ومؤسسات فاعلة.",
  };
}

export default async function SiteLayout({ children }) {
  const [settings, menus, searchIndex, uiOverrides] = await Promise.all([
    getSettings(),
    getMenus(),
    getSearchIndex(),
    getUiOverrides(),
  ]);

  const navSettings = {
    brand: settings.brand,
    brandEn: settings.brandEn,
    organization: settings.organization,
    organizationEn: settings.organizationEn,
    logoImage: settings.logoImage || "",
    socials: settings.socials || [],
  };

  const footerSettings = {
    brand: settings.brand,
    brandEn: settings.brandEn,
    organization: settings.organization,
    organizationEn: settings.organizationEn,
    logoImage: settings.logoImage || "",
    footer: settings.footer,
    footerEn: settings.footerEn,
    footerCtaHref: settings.footerCtaHref || "/contact/",
    socials: settings.socials || [],
  };

  return (
    <LocaleProvider overrides={uiOverrides}>
      <Navigation settings={navSettings} menu={menus.header || []} searchIndex={searchIndex} />
      <main id="content" tabIndex="-1">
        <div className="wrap">{children}</div>
      </main>
      <Footer settings={footerSettings} menu={menus.footer || []} />
      <Motion />
      <EditorBar />
    </LocaleProvider>
  );
}
