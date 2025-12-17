"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { slides } from "@/lib/slides";

export default function TableOfContents() {
  const pathname = usePathname();
  const clean = pathname?.startsWith("/(slides)") ? pathname.replace("/(slides)", "") : pathname;

  return (
    <aside className="hidden lg:block">
      <div className="glass ringGlow sticky top-8 rounded-3xl p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-white/85">Mục lục</p>
          <span className="badge">4 pages</span>
        </div>

        <div className="mt-3 space-y-2">
          {slides.map((s) => {
            const active = s.slug === clean;
            return (
              <Link
                key={s.slug}
                href={s.slug}
                className={`block rounded-2xl border px-3 py-2 text-sm transition ${
                  active
                    ? "border-white/20 bg-white/10 text-white"
                    : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
                }`}
              >
                <div className="font-medium">{s.title}</div>
                <div className="text-xs text-white/55 mt-1">{s.subtitle}</div>
              </Link>
            );
          })}
        </div>

        <div className="mt-4 text-xs text-white/55">
          Tip: dùng phím <span className="text-white/80">←</span>/<span className="text-white/80">→</span> để lật trang.
        </div>
      </div>
    </aside>
  );
}
