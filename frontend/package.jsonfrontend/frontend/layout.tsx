import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'P.K. Giri Labs',
  description: 'AI Agent & Neural Spark Platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>  );
}
