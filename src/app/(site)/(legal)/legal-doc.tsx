import Link from "next/link";
import type { ReactNode } from "react";
import { LEGAL } from "@/lib/legal";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Kerangka halaman dokumen hukum: judul, tanggal berlaku, daftar isi, lalu pasal bernomor. */
export function LegalDoc({
  title,
  accent,
  intro,
  sections,
  other,
}: {
  title: string;
  accent: string;
  intro: ReactNode;
  sections: LegalSection[];
  other: { href: string; label: string };
}) {
  return (
    <article>
      <header className="max-w-3xl">
        <p className="text-sm font-semibold text-slate-600">Berlaku sejak {LEGAL.updated}</p>
        <h1 className="mt-2 text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
          {title} <span className="font-serif font-normal italic text-slate-700">{accent}</span>
        </h1>
        <div className="mt-5 space-y-3 text-lg leading-relaxed text-slate-700">{intro}</div>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
        <nav aria-label="Daftar isi" className="lg:sticky lg:top-8 lg:self-start">
          <p className="mb-3 text-sm font-bold text-ink">Daftar isi</p>
          <ol className="space-y-1 text-sm">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex min-h-9 items-center gap-2 rounded-lg px-2 text-slate-600 hover:bg-surface hover:text-ink">
                  <span className="w-5 shrink-0 tabular text-slate-500">{i + 1}.</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-line pt-4 text-sm text-slate-600">
            Baca juga{" "}
            <Link href={other.href} className="font-semibold text-brand-700 dark:text-[#93c5fd] underline-offset-2 hover:underline">
              {other.label}
            </Link>
          </p>
        </nav>

        <div className="max-w-3xl space-y-12 rounded-[24px] border border-line bg-surface p-6 sm:p-10">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-8">
              <h2 id={`${s.id}-h`} className="text-xl font-semibold tracking-tight text-ink">
                <span className="mr-2 tabular text-slate-500">{i + 1}.</span>
                {s.title}
              </h2>
              <div className="legal-body mt-3 space-y-3 leading-relaxed text-slate-700">{s.body}</div>
            </section>
          ))}

          <section aria-labelledby="kontak-h" className="rounded-2xl bg-paper p-5">
            <h2 id="kontak-h" className="font-semibold text-ink">Ada pertanyaan?</h2>
            <p className="mt-1 text-slate-700">
              Hubungi {LEGAL.operator} di{" "}
              <a href={`mailto:${LEGAL.contactEmail}`} className="font-semibold text-brand-700 dark:text-[#93c5fd] underline underline-offset-2">
                {LEGAL.contactEmail}
              </a>
              . Kami menjawab paling lambat 14 hari kerja.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
