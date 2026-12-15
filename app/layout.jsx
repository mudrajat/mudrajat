import "./globals.css";
import {getSettings} from "../lib/content";
import {Navigation, SiteFooter, SkipLink} from "../components/Nav";
import {LocaleAttributes} from "../components/Locale";
import {Motion} from "../components/Motion";

export const metadata={title:{default:"مؤسسة مُدرجات للتنمية",template:"%s | مُدرجات"},description:"مؤسسة مُدرجات للتنمية، نلتقي حول احتياجات المجتمع، ونفتح أبوابًا للتعلّم والعمل والمشاركة في بناء مستقبل أفضل."};
export default async function Layout({children}) {
  const settings=await getSettings();
  return <html lang="ar" dir="rtl"><body className="light">
    <SkipLink/>
    <Navigation settings={{logo:settings.logo,socialLinks:settings.socialLinks}}/>
    <main id="content" tabIndex="-1"><div className="wrap">{children}</div></main>
    <SiteFooter settings={{logo:settings.logo,socialLinks:settings.socialLinks}}/><LocaleAttributes/><Motion/>
  </body></html>;
}
