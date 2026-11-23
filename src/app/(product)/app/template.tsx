"use client";

import { motion } from "motion/react";
import { easeOut } from "@/components/motion";

// template.tsx dipasang ulang tiap navigasi: konten masuk halus untuk kontinuitas antar halaman.
export default function AppTemplate({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: easeOut }}>
      {children}
    </motion.div>
  );
}
