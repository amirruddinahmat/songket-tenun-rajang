import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-24 lg:py-36">
      <h1 className="text-5xl sm:text-6xl">We could not find that page.</h1>
      <p className="mt-5 max-w-md leading-relaxed text-taupe">The piece may have been sold or the link may be out of date.</p>
      <Link href="/shop" className="btn btn-primary mt-8">
        Explore the Collection
      </Link>
    </div>
  );
}
