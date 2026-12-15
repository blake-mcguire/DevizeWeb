"use client";

import { cn } from "@/lib/cn";

/** Opens the browser's print dialog, where "Save as PDF" makes the handout (see the print rules in globals.css). */
export function PrintButton({ className, children = "Save this brief as a PDF" }: { className?: string; children?: React.ReactNode }) {
  return (
    <button type="button" onClick={() => window.print()} className={cn("no-print cursor-pointer font-bold underline underline-offset-4", className)}>
      {children}
    </button>
  );
}
