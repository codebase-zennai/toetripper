import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        textAlign: "center",
        padding: "32px",
      }}
    >
      <h1 style={{ fontSize: "clamp(3rem, 10vw, 6rem)", margin: 0 }}>404</h1>
      <p style={{ fontSize: "1.125rem", color: "#5c5c58", margin: 0 }}>
        Page Not Found
      </p>
      <Link href="/" style={{ color: "#1a3d1f", fontWeight: 600 }}>
        Back to home
      </Link>
    </main>
  );
}
