import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Sasank's Garage | Gana Sasank Reddy Gajjala",
  description: 'Portfolio of Gana Sasank Reddy Gajjala, Software Engineer specializing in Java, backend systems, and cloud technologies.'
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
