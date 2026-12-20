import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-bold">We don&apos;t have that page (yet)</h1>
      <p className="mt-2 text-stone-700">We&apos;re adding new models all the time.</p>
      <Link href="/cars" className="mt-6 inline-block rounded-lg bg-red-600 px-5 py-3 font-semibold text-white">
        Browse all car guides
      </Link>
    </div>
  );
}
