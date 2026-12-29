"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { travel } from "@/lib/store";

/** A link that plays the scene change when it leads back to the signpost. */
export default function BackLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={className}
      onClick={(e) => {
        if (href !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        travel("/", { x: e.clientX, y: e.clientY });
      }}
    >
      {children}
    </Link>
  );
}
