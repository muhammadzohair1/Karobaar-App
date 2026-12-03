export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero skeleton */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="h-6 w-48 animate-pulse rounded-full bg-slate-200" />
            <div className="h-12 w-3/4 animate-pulse rounded bg-slate-200" />
            <div className="h-8 w-5/6 animate-pulse rounded bg-slate-200" />
            <div className="h-8 w-2/3 animate-pulse rounded bg-slate-200" />
            <div className="h-10 w-40 animate-pulse rounded-full bg-slate-200" />
          </div>
          <div className="aspect-[16/10] w-full animate-pulse rounded-2xl bg-slate-200" />
        </div>
      </section>

      {/* Features skeleton */}
      <section className="border-y border-slate-200/80 bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center space-y-4">
            <div className="mx-auto h-6 w-48 animate-pulse rounded-full bg-slate-200" />
            <div className="h-10 w-3/4 animate-pulse rounded bg-slate-200" />
            <div className="h-6 w-1/2 animate-pulse rounded bg-slate-200" />
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-slate-50 p-7 animate-pulse space-y-4">
                <div className="h-6 w-20 animate-pulse rounded-lg bg-slate-200" />
                <div className="h-7 w-3/4 animate-pulse rounded bg-slate-200" />
                <div className="h-5 w-full animate-pulse rounded bg-slate-200" />
                <div className="h-5 w-2/3 animate-pulse rounded bg-slate-200" />
                <div className="h-1 w-10 animate-pulse rounded-full bg-slate-200" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest products skeleton */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="space-y-4">
            <div className="h-6 w-40 animate-pulse rounded-full bg-slate-200" />
            <div className="h-10 w-3/4 animate-pulse rounded bg-slate-200" />
            <div className="h-6 w-5/6 animate-pulse rounded bg-slate-200" />
          </div>
          <div className="h-6 w-32 animate-pulse rounded bg-slate-200" />
        </div>
        <div className="mt-12 grid grid-cols-1 place-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="group flex w-80 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm animate-pulse">
              <div className="relative flex h-56 w-full items-center justify-center overflow-hidden bg-slate-100 p-6" />
              <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                <div className="h-6 w-3/4 animate-pulse rounded bg-slate-200" />
                <div className="h-5 w-full animate-pulse rounded bg-slate-200" />
                <div className="h-5 w-1/2 animate-pulse rounded bg-slate-200" />
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="h-7 w-24 animate-pulse rounded bg-slate-200" />
                  <div className="ml-auto h-10 w-28 animate-pulse rounded-lg bg-slate-200" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA skeleton */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-16 text-center shadow-2xl sm:px-12 animate-pulse">
          <div className="relative z-10 space-y-6">
            <div className="mx-auto h-6 w-56 animate-pulse rounded-full bg-slate-700" />
            <div className="h-10 w-3/4 animate-pulse rounded bg-slate-700 mx-auto" />
            <div className="h-6 w-1/2 animate-pulse rounded bg-slate-700 mx-auto" />
            <div className="flex flex-wrap justify-center gap-4">
              <div className="h-10 w-40 animate-pulse rounded-full bg-slate-700" />
              <div className="h-10 w-40 animate-pulse rounded-full bg-slate-700" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}