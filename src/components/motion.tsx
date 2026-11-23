"use client";

import { MotionConfig, animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

const idr = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });

/** Semua motion menghormati prefers-reduced-motion. */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export const easeOut = [0.22, 1, 0.36, 1] as const;

/**
 * Angka Rupiah yang bergulir ke nilai baru.
 * Tujuan: menarik mata ke hasil hitungan yang baru berubah.
 */
export function AnimatedRupiah({ value, prefix = "Rp ", className }: { value: number; prefix?: string; className?: string }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => `${prefix}${idr.format(Math.round(v))}`);

  useEffect(() => {
    if (reduce) {
      mv.set(value);
      return;
    }
    const controls = animate(mv, value, { duration: 0.6, ease: easeOut });
    return () => controls.stop();
  }, [value, reduce, mv]);

  return (
    <motion.span className={className} aria-live="polite">
      {text}
    </motion.span>
  );
}

/** Muncul sekali saat masuk viewport (landing). */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, ease: easeOut, delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Motif identitas: garis ukur ala gambar kerja (garis dimensi bertakik).
 * Digambar dari kiri ke kanan sekali saat terlihat.
 */
export function DimLine({ className, label }: { className?: string; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className={`flex items-center gap-2 text-brand-700 ${className ?? ""}`} aria-hidden="true">
      <span className="h-3 w-px bg-current" />
      <motion.span
        className="h-px flex-1 origin-left bg-current"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : undefined}
        transition={{ duration: 0.9, ease: easeOut, delay: 0.15 }}
      />
      {label && <span className="text-[11px] font-semibold tabular">{label}</span>}
      {label && (
        <motion.span
          className="h-px flex-1 origin-right bg-current"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : undefined}
          transition={{ duration: 0.9, ease: easeOut, delay: 0.15 }}
        />
      )}
      <span className="h-3 w-px bg-current" />
    </div>
  );
}
