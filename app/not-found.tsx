import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell flex min-h-svh flex-col items-start justify-center">
      <h1 className="heading-2">This page could not be found</h1>
      <p className="lead mt-6 max-w-xl">The address may have changed. The homepage links to every part of the company.</p>
      <Link href="/" className="btn btn-royal mt-8">Go to the homepage</Link>
    </main>
  );
}
