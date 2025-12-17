"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import { slides } from "@/lib/slides";

export default function NavArrows() {
  const pathname = usePathname();
  const router = useRouter();

  const currentIndex = useMemo(() => {
    const clean = pathname?.startsWith("/(slides)") ? pathname.replace("/(slides)", "") : pathname;
    return slides.findIndex((s) => s.slug === clean);
  }, [pathname]);

  const prev = currentIndex > 0 ? slides[currentIndex - 1].slug : null;
  const next = currentIndex >= 0 && currentIndex < slides.length - 1 ? slides[currentIndex + 1].slug : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && prev) router.push(prev);
      if (e.key === "ArrowRight" && next) router.push(next);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [prev, next, router]);

  return (
    <div className="flex items-center gap-2">
      <Link
        href={prev ?? slides[0].slug}
        className={`btn ${!prev ? "opacity-50 pointer-events-none" : ""}`}
        aria-disabled={!prev}
      >
        ← Trước
      </Link>

      <Link
        href={next ?? slides[slides.length - 1].slug}
        className={`btn btnPrimary ${!next ? "opacity-50 pointer-events-none" : ""}`}
        aria-disabled={!next}
      >
        Sau →
      </Link>
    </div>
  );
}
