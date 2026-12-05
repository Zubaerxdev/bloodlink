"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Droplet, Menu, X } from "lucide-react";
import PageContainer from "@/components/shared/PageContainer";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/find-donors", label: "Find Donors" },
  { href: "/track-request", label: "Track Request" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpenForPath(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    if (href === "/find-donors") {
      return pathname === "/find-donors" || pathname === "/donors";
    }
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E2DE] bg-white/95 backdrop-blur-xs">
      <div className="border-b border-[#E7E2DE] bg-[#FAF8F6] px-4 py-1.5 text-center text-xs text-[#52525B]">
        <span>
          <strong className="font-semibold text-[#202124]">Prototype Demo:</strong>{" "}
          Local sample data only — no real donor contact, alerts, or medical services.
        </span>
      </div>
      <PageContainer>
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-md py-1 text-[#202124] hover:opacity-90"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#C62828] text-white">
                <Droplet className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-lg font-semibold tracking-tight text-[#202124]">
                  BloodLink
                </span>
                <span className="text-[11px] font-medium text-[#71717A]">
                  by TRIAXIS
                </span>
              </span>
            </Link>
          </div>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#FDF2F2] text-[#C62828]"
                      : "text-[#52525B] hover:bg-[#FAF8F6] hover:text-[#202124]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/request-blood"
              aria-current={pathname === "/request-blood" ? "page" : undefined}
              className="inline-flex h-10 items-center justify-center rounded-md bg-[#C62828] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#A61F24]"
            >
              Request Blood
            </Link>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/request-blood"
              className="inline-flex h-10 items-center justify-center rounded-md bg-[#C62828] px-3 text-xs font-semibold text-white hover:bg-[#A61F24]"
            >
              Request Blood
            </Link>
            <button
              type="button"
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E7E2DE] bg-white text-[#202124] hover:bg-[#FAF8F6]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </PageContainer>

      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-[#E7E2DE] bg-white md:hidden"
        >
          <PageContainer className="py-3">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenForPath(null)}
                      className={`flex min-h-11 items-center rounded-md px-3 text-sm font-medium ${
                        active
                          ? "bg-[#FDF2F2] text-[#C62828]"
                          : "text-[#202124] hover:bg-[#FAF8F6]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-2">
                <Link
                  href="/request-blood"
                  onClick={() => setOpenForPath(null)}
                  className="flex min-h-11 w-full items-center justify-center rounded-md bg-[#C62828] px-4 text-sm font-semibold text-white hover:bg-[#A61F24]"
                >
                  Request Blood (Demo)
                </Link>
              </li>
            </ul>
          </PageContainer>
        </nav>
      ) : null}
    </header>
  );
}
