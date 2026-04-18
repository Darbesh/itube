"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Discover" },
  { href: "/search?q=creator", label: "Search" },
  { href: "/shorts", label: "Shorts" },
  { href: "/dashboard", label: "Studio" },
  { href: "/upload", label: "Upload" },
  { href: "/auth", label: "Login" }
];

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/30 bg-dune/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-lg font-bold text-dune">
            iT
          </span>
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-ink/50">Creator video cloud</p>
            <p className="text-xl font-semibold text-ink">iTube</p>
          </div>
        </Link>

        <nav className="hidden gap-2 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "rounded-full px-4 py-2 text-sm font-medium transition",
                pathname === item.href
                  ? "bg-ink text-dune"
                  : "bg-white/60 text-ink/70 hover:bg-white hover:text-ink"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
