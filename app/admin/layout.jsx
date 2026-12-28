import "./admin.css";

export const metadata = {
  title: "لوحة التحكم | مُدرجات للتنمية",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }) {
  return (
    <div className="adm-root" dir="rtl" lang="ar">
      {children}
    </div>
  );
}
