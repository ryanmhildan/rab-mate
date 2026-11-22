"use client";

import type { ComponentProps } from "react";
import { Button } from "./ui";

/** Tombol submit yang meminta konfirmasi dulu; dipakai di dalam <form action={...}>. */
export function ConfirmButton({ message, ...p }: ComponentProps<typeof Button> & { message: string }) {
  return (
    <Button
      type="submit"
      {...p}
      onClick={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
    />
  );
}
