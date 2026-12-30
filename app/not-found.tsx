import Link from "next/link";
import { T } from "@/lib/i18n";

export default function NotFound() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-24 text-center">
      <h1 className="text-3xl font-semibold"><T id="Halaman tidak ditemukan" en="Page not found" /></h1>
      <p className="mt-3 text-muted-foreground"><T id="Halaman yang Anda cari tidak ada." en="The page you requested does not exist." /></p>
      <Link href="/" className="mt-6 inline-block rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"><T id="Kembali ke beranda" en="Go home" /></Link>
    </div>
  );
}
