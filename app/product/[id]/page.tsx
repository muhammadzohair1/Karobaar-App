import { products } from '@/app/data/products';
import { notFound } from 'next/navigation';
import { formatPKR } from '@/lib/format';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));
  if (!product) {
    return { title: 'Product Not Found | Karobaar' };
  }
  return {
    title: product.name,
    description: product.detail,
    openGraph: {
      title: product.name,
      description: product.detail,
      images: [product.src],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: product.detail,
      images: [product.src],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));
  if (!product) notFound();

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <nav
        className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8"
        aria-label="Breadcrumb"
      >
        <ol className="flex items-center gap-2 text-sm text-slate-500">
          <li>
            <Link href="/" className="hover:text-brand-600 transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/shop" className="hover:text-brand-600 transition-colors">
              Shop
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-slate-900 font-medium truncate max-w-[200px]">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Product Content */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Product Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100">
              <Image
                src={product.src}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Category badge */}
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
              {product.category}
            </div>
          </div>

          {/* Product Details */}
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-3 text-base leading-7 text-slate-600">
              {product.detail}
            </p>

            {/* Price */}
            <div className="mt-6 flex items-center gap-4">
              <span className="text-3xl font-extrabold text-brand-600">
                {formatPKR(product.price)}
              </span>
              <span className="text-sm text-slate-500">incl. 2-year warranty</span>
            </div>

            {/* Specs placeholder */}
            <div className="mt-8 space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Key Specifications</h3>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-slate-500">Processor</dt>
                  <dd className="font-medium text-slate-900">
                    {product.detail.split('•')[0]?.trim() || 'See full details'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Memory</dt>
                  <dd className="font-medium text-slate-900">
                    {product.detail.split('•')[1]?.trim() || 'See full details'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Storage</dt>
                  <dd className="font-medium text-slate-900">
                    {product.detail.split('•')[2]?.trim() || 'See full details'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Display</dt>
                  <dd className="font-medium text-slate-900">
                    {product.detail.split('•')[3]?.trim() || 'See full details'}
                  </dd>
                </div>
              </dl>
            </div>

            {/* CTA Placeholder */}
            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h4 className="font-bold text-slate-900">Coming in Phase 2</h4>
              <p className="mt-2 text-sm text-slate-600">
                Full specifications, warranty terms, configuration options, and
                checkout will be available in the next development phase.
              </p>
            </div>

            {/* Back link */}
            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-brand-600 hover:text-brand-700 font-bold text-sm transition-colors"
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
                Back to Shop
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}