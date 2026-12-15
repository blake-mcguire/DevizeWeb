"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

/** "New post": a blank draft from content/blog/_template.md, then straight into the editor. */
export function NewPostButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function create() {
    setBusy(true);
    try {
      const res = await fetch("/api/admin/posts", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || `Error ${res.status}`);
      router.push(`/admin/blog/${data.slug}`);
    } catch (e) {
      alert(`Couldn't start a post: ${(e as Error).message}`);
      setBusy(false);
    }
  }
  return (
    <Button onClick={create} disabled={busy} size="sm">
      {busy ? "Starting…" : "New post"}
    </Button>
  );
}
