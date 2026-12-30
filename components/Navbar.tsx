"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import ReadingProgress from "@/components/ReadingProgress";

const links = [
  { name: "Learn", href: "/learn" },
  { name: "Build", href: "/build" },
  { name: "Earn", href: "/earn" },
  { name: "Invest", href: "/invest" },
  { name: "Opportunities", href: "/opportunities" },
  { name: "Tools", href: "/tools" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(false);
        router.push("/search");
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [router]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 901px)");
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false);
    }
    function closeOnDesktop() { if (desktop.matches) setOpen(false); }
    function closeOnHistory() { setOpen(false); }
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("pointerdown", closeOutside);
    window.addEventListener("popstate", closeOnHistory);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("popstate", closeOnHistory);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  function navItems() {
    return links.map(({ name, href }) => (
      <Link key={href} href={href} className="nav-link"
        aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined}
        onClick={() => setOpen(false)}>
        {name}
      </Link>
    ));
  }

  return (
    <header className="site-header" ref={headerRef}>
      <div className="site-width header-inner">
        <Link href="/" className="brand" aria-label="One for Grind home" onClick={() => setOpen(false)}>
          <BrandMark /><span className="brand-name">One for Grind</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">{navItems()}</nav>
        <div className="header-actions">
          <Link href="/search" className="search-link" aria-label="Search the hub" title="Search (Ctrl or Command + K)" onClick={() => setOpen(false)}>
            <Search size={17} strokeWidth={1.8} /><span>Search</span>
          </Link>
          <button ref={toggleRef} className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(value => !value)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>{navItems()}</nav>
      <ReadingProgress />
    </header>
  );
}

