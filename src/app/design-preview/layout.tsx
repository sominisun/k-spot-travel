import '../globals.css';
export const metadata = { robots: { index: false, follow: false } };
export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className="loc-en"><body>{children}</body></html>;
}
