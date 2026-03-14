import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'スライド生成AI',
  description: 'AIでプレゼンスライドを自動生成するデモアプリ',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${geist.variable} font-sans antialiased bg-gray-50 min-h-screen`}>
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-blue-600 hover:text-blue-700 transition-colors">
              スライド生成AI
            </Link>
            <nav className="flex gap-4">
              <Link
                href="/"
                className="text-sm text-gray-600 hover:text-blue-600 transition-colors font-medium"
              >
                生成
              </Link>
              <Link
                href="/history"
                className="text-sm text-gray-600 hover:text-blue-600 transition-colors font-medium"
              >
                履歴
              </Link>
            </nav>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
