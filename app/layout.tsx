import './globals.css';
export const metadata = { title: 'Gigi MVP', description: 'AI travel advisor prototype for gloobles' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
