export default function RootNotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 32,
        textAlign: "center",
        fontFamily: '"Tajawal", Tahoma, Arial, sans-serif',
        background: "#ffffff",
        color: "#252120",
      }}
    >
      <div>
        <div style={{ fontSize: 64, fontWeight: 900, color: "#b88b2a" }}>404</div>
        <h1 style={{ margin: "10px 0 8px" }}>هذه الصفحة غير موجودة.</h1>
        <p style={{ color: "#6e675e", marginBottom: 24 }}>
          يمكنك العودة إلى الصفحة الرئيسية ومتابعة التصفح.
        </p>
        <a
          href="/"
          style={{
            display: "inline-block",
            padding: "12px 24px",
            background: "#f8d885",
            color: "#252120",
            borderRadius: 6,
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          العودة للرئيسية
        </a>
      </div>
    </div>
  );
}
