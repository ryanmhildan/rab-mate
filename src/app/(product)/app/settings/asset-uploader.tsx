"use client";
/* eslint-disable @next/next/no-img-element */

import { useActionState, useRef } from "react";
import { Card } from "@/components/ui";
import { removeAsset, uploadAsset, type AssetKind, type FormState } from "./actions";

export function AssetUploader({ kind, title, hint, url }: { kind: AssetKind; title: string; hint: string; url: string | null }) {
  const [state, action, pending] = useActionState<FormState, FormData>(uploadAsset.bind(null, kind), undefined);
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="mt-0.5 text-xs text-slate-600">{hint}</p>
        </div>
        {url && (
          <form action={removeAsset.bind(null, kind)}>
            <button className="text-xs text-red-600 hover:underline">Hapus</button>
          </form>
        )}
      </div>

      <div className="mt-3 flex h-24 items-center justify-center rounded-ctl bg-[repeating-conic-gradient(#e2e5ea_0_25%,#fff_0_50%)] bg-[length:16px_16px] border border-line">
        {url ? (
          <img src={url} alt={title} className="max-h-20 max-w-full object-contain" />
        ) : (
          <span className="text-xs text-slate-600">Belum ada gambar</span>
        )}
      </div>

      <form ref={formRef} action={action} className="mt-3">
        <label className="block cursor-pointer rounded-ctl bg-paper-deep px-3 py-2 text-center text-sm font-semibold text-slate-700 hover:bg-line">
          {pending ? "Mengunggah..." : url ? "Ganti gambar" : "Unggah gambar"}
          <input
            type="file"
            name="file"
            accept="image/png,image/jpeg,image/webp"
            className="sr-only"
            disabled={pending}
            onChange={() => formRef.current?.requestSubmit()}
          />
        </label>
      </form>
      {state?.error && <p className="mt-2 text-xs text-red-600">{state.error}</p>}
    </Card>
  );
}
