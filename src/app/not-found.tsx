import Link from "next/link";

/** Shown for paths outside the two locales. */
export default function NotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0 }}>
        <div style={{ textAlign: "center" }}>
          <p style={{ letterSpacing: "0.4em", fontSize: 12 }}>REVORA</p>
          <h1 style={{ fontWeight: 500 }}>Page not found</h1>
          <Link href="/en">Go to the home page</Link>
        </div>
      </body>
    </html>
  );
}
