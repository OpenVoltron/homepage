import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="page-wrap not-found">
      <h1>404</h1>
      <p>Page not found / 页面不存在</p>
      <Link href="/" className="text-link">
        OpenVoltron ↗
      </Link>
    </main>
  );
}
