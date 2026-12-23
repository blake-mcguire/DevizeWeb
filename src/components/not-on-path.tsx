"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Leaves its children out on one page. For the site footer's long link lists on a page whose only job is one booking
 * (the Sprint page, 17 Dec 2026 blind review: about 3 phone screens of exits after the page's last button).
 */
export function NotOnPath({ path, children }: { path: string; children: ReactNode }) {
  return usePathname() === path ? null : <>{children}</>;
}
