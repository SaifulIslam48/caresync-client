import Link from "next/link";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <div className="container-x py-28 text-center">
      <p className="serif text-6xl font-bold text-brand">404</p>
      <h1 className="mt-4 text-3xl">We couldn’t find that page</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">The link may be out of date. Search for a specialist or head back to the home page.</p>
      <div className="mt-8 flex justify-center gap-3"><Link href="/" className="btn btn-primary">Go home</Link><Link href="/doctors" className="btn btn-ghost">Find specialists</Link></div>
    </div>
  );
}
