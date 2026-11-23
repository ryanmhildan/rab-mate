"use client";

import { useActionState } from "react";
import type { Client } from "@/generated/prisma/client";
import { Button, Field, Input, Textarea } from "@/components/ui";
import { saveClient, type ClientState } from "./actions";

export function ClientForm({ client }: { client?: Client }) {
  const [state, action, pending] = useActionState<ClientState, FormData>(saveClient.bind(null, client?.id ?? null), undefined);

  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <Field label="Nama klien / instansi" className="sm:col-span-2">
        <Input name="name" defaultValue={client?.name} required />
      </Field>
      <Field label="Nama penanggung jawab" hint="Pihak kedua yang menandatangani BAST">
        <Input name="contactPerson" defaultValue={client?.contactPerson} />
      </Field>
      <Field label="Jabatan">
        <Input name="contactTitle" defaultValue={client?.contactTitle} />
      </Field>
      <Field label="Telepon">
        <Input name="phone" defaultValue={client?.phone} />
      </Field>
      <Field label="Email">
        <Input name="email" type="email" defaultValue={client?.email} />
      </Field>
      <Field label="Alamat" className="sm:col-span-2">
        <Textarea name="address" defaultValue={client?.address} rows={2} />
      </Field>
      <div className="flex items-center gap-3 sm:col-span-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Menyimpan..." : client ? "Simpan perubahan" : "Tambah klien"}
        </Button>
        {state?.error && <span className="text-sm text-red-600">{state.error}</span>}
      </div>
    </form>
  );
}
