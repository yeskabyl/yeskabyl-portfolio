import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 sm:px-8">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl font-medium tracking-tight sm:text-6xl">
        This page was <span className="font-serif font-normal italic text-accent-soft">not retrieved.</span>
      </h1>
      <p className="mt-5 max-w-md text-muted">No matching passage found. Let&apos;s go back to somewhere grounded.</p>
      <Link href="/" className="btn-ghost mt-10 self-start">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back home
      </Link>
    </main>
  );
}
