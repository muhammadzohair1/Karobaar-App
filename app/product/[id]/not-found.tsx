import Link from 'next/link';

export default function ProductNotFound() {
  return (
    <main className="min-h-[60vh] flex items-center justify-center bg-slate-50 px-4">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-slate-900">Product Not Found</h1>
        <p className="mt-3 text-slate-600">
          The laptop you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-200 transition-all hover:-translate-y-1 hover:bg-brand-700"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Browse All Laptops
        </Link>
      </div>
    </main>
  );
}