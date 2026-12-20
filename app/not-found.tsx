import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page grid min-h-[70vh] place-items-center pt-24 text-center">
      <div>
        <p className="font-mono text-xs text-accent">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-fg">Page not found</h1>
        <p className="mt-3 text-muted">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/" className="mt-8 inline-flex min-h-11 items-center rounded-full bg-fg px-5 text-sm font-medium text-bg">
          Back to home
        </Link>
      </div>
    </section>
  );
}
