export default function PrintLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-slate-300 pb-10 print:bg-white print:pb-0">{children}</div>;
}
