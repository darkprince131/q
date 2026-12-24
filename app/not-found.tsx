import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="wrap flex min-h-[80dvh] flex-col justify-center pt-24">
      <h1 className="t-page">Page not found</h1>
      <p className="lead mt-5">This address does not exist on the new site. It may have moved.</p>
      <Link href="/" className="btn btn-main mt-9 self-start">Go to the homepage</Link>
    </main>
  );
}
