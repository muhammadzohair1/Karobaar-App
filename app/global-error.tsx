'use client';

import { Geist, Geist_Mono } from 'next/font/google';
import Link from 'next/link';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <title>Error | Karobaar</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style>{`
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body { font-family: system-ui, -apple-system, sans-serif; background: #f8fafc; color: #1e293b; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 1rem; }
          .container { max-width: 24rem; text-align: center; }
          .icon { width: 4rem; height: 4rem; margin: 0 auto 1.5rem; background: #fee2e2; border-radius: 1rem; display: flex; align-items: center; justify-content: center; color: #dc2626; }
          h1 { font-size: 1.5rem; font-weight: 800; margin-bottom: 0.75rem; }
          p { color: #64748b; margin-bottom: 1.5rem; }
          .btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; padding: 0.75rem 1.5rem; border-radius: 9999px; font-weight: 700; font-size: 0.875rem; text-decoration: none; transition: all 0.2s; }
          .btn-primary { background: #4f46e5; color: white; box-shadow: 0 10px 15px -3px rgba(79, 70, 229, 0.4); }
          .btn-primary:hover { background: #4338ca; transform: translateY(-2px); }
        `}</style>
      </head>
      <body>
        <div className="container">
          <div className="icon" aria-hidden="true">
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1>Something went wrong</h1>
          <p>A critical error occurred. Please refresh the page or try again later.</p>
          <Link href="/" className="btn btn-primary">Refresh Page</Link>
        </div>
      </body>
    </html>
  );
}