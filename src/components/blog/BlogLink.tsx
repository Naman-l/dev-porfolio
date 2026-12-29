"use client";

import type { ComponentPropsWithoutRef } from "react";
import { sfx } from "@/lib/sound";
import { travel } from "@/lib/store";

export function BlogLink({ href = "", onClick, ...props }: ComponentPropsWithoutRef<"a">) {
  const internal = href.startsWith("/");

  if (!internal) {
    return <a href={href} target="_blank" rel="noreferrer" onClick={onClick} {...props} />;
  }

  return (
    <a
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        sfx.click();
        travel(href, { x: e.clientX, y: e.clientY });
      }}
      {...props}
    />
  );
}
