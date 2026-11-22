"use client";

import { useActionState } from "react";
import { Button, Field, Input, Select, Textarea } from "@/components/ui";
import type { ProjectState } from "./actions";

type Props = {
  action: (s: ProjectState, f: FormData) => Promise<ProjectState>;
  clients: { id: string; name: string }[];
  project?: {
    name: string;
    clientId: string | null;
    location: string;
    description: string;
    status: string;
    startDate: string;
    endDate: string;
  };
  submitLabel: string;
};

export function ProjectForm({ action: serverAction, clients, project, submitLabel }: Props) {
  const [state, action, pending] = useActionState<ProjectState, FormData>(serverAction, undefined);

  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <Field label="Nama proyek / pekerjaan" className="sm:col-span-2">
        <Input name="name" defaultValue={project?.name} required placeholder="Renovasi Kantor Lt. 2" />
      </Field>
      <Field label="Klien" hint={clients.length === 0 ? "Belum ada klien. Tambahkan di menu Klien." : undefined}>
        <Select name="clientId" defaultValue={project?.clientId ?? ""}>
          <option value="">— Tanpa klien —</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Lokasi">
        <Input name="location" defaultValue={project?.location} />
      </Field>
      <Field label="Tanggal mulai">
        <Input name="startDate" type="date" defaultValue={project?.startDate} />
      </Field>
      <Field label="Tanggal selesai">
        <Input name="endDate" type="date" defaultValue={project?.endDate} />
      </Field>
      {project && (
        <Field label="Status">
          <Select name="status" defaultValue={project.status}>
            <option value="DRAFT">Draft</option>
            <option value="BERJALAN">Berjalan</option>
            <option value="SELESAI">Selesai</option>
            <option value="BATAL">Batal</option>
          </Select>
        </Field>
      )}
      <Field label="Keterangan" className="sm:col-span-2">
        <Textarea name="description" defaultValue={project?.description} rows={3} />
      </Field>
      <div className="flex items-center gap-3 sm:col-span-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Menyimpan..." : submitLabel}
        </Button>
        {state?.error && <span className="text-sm text-red-600">{state.error}</span>}
      </div>
    </form>
  );
}
