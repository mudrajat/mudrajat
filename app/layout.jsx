import "./globals.css";
import {getSettings} from "../lib/content";
import {Navigation} from "../components/Nav";
import {Motion} from "../components/Motion";
import {pageNames} from "../content/navigation";

export const metadata={title:{default:"مدرجات للتنمية",template:"%s | مدرجات"},description:"مؤسسة مدرجات للتنمية — البرامج والمشاريع والأخبار ومركز المعرفة."};
export default async function Layout({children}) {
  const settings=await getSettings();
  return <html lang="ar" dir="rtl"><body className="light">
    <a className="skip-link" href="#content">انتقل إلى المحتوى</a>
    <Navigation settings={{logo:settings.logo,brand:settings.brand,organization:settings.organization,notice:settings.notice}}/>
    <main id="content" tabIndex="-1"><div className="wrap">{children}</div></main>
    <footer><div className="wrap"><div className="split"><div><h2>{settings.brand} للتنمية</h2><p>{settings.footer}</p></div>
    <div><span className="eyebrow">لنعمل معًا</span><h3>لكل مساهمة، مساحة تصنع فرقًا.</h3><a href="/contact/">تواصل مع المؤسسة</a></div></div>
    <div className="links">{["about","knowledge","reports","team","join","contact","faq","privacy"].map(p=><a key={p} href={"/"+p+"/"}>{pageNames[p]}</a>)}</div>
    <div className="foot-bottom"><span>{settings.organization} © {new Intl.NumberFormat("ar-YE",{useGrouping:false,numberingSystem:"arab"}).format(new Date().getFullYear())}</span></div></div></footer><Motion/>
  </body></html>;
}
