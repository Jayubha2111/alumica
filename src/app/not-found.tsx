import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-wide flex flex-col items-center justify-center py-32 text-center">
      <p className="eyebrow mb-4">404</p>
      <h1 className="section-heading">This page wandered off</h1>
      <p className="mt-4 max-w-md text-sm text-primary-700/70 dark:text-secondary-300/60">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Back to Home
      </Link>
    </section>
  );
}
