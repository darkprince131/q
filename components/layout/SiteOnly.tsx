"use client";
import { usePathname } from "next/navigation";
/* The blog editor has its own header, so the site's nav and footer step aside there. */
export function SiteOnly({ children }: { children: React.ReactNode }) { return usePathname().startsWith("/admin") ? null : children; }
