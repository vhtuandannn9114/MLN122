"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { slides } from "@/lib/slides";

export default function TopBar() {
  const pathname = usePathname();
  const clean = pathname?.startsWith("/(slides)") ? pathname.replace("/(slides)", "") : pathname;

  const label = (slug: string) => {
    if (slug === "/issue") return "Vấn đề";
    if (slug === "/intro") return "Lý luận";
    if (slug === "/risk") return "Tác động";
    if (slug === "/autonomy") return "Vận dụng";
    return "Nhận xét";
  };

  return (
    <div className="panel rounded-2xl px-5 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div
          className="h-10 w-10 rounded-xl grid place-items-center"
          style={{
            background: "rgba(139,92,246,.12)",
            border: "1px solid rgba(139,92,246,.25)",
          }}
        >
          <span className="text-white/90 text-lg">✦</span>
        </div>
        <div>
          <div className="font-semibold tracking-tight">MLN122 • DAVID RICARDO</div>
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-2">
        {slides.map((s) => {
          const active = s.slug === clean;
          return (
            <Link key={s.slug} href={s.slug} className={`tab ${active ? "tabActive" : ""}`}>
              {label(s.slug)}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
