"use client";

import { useEffect, useState } from "react";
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

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(false);
        router.push("/search");
      }
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [router]);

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
    <header className="site-header">
      <div className="site-width header-inner">
        <Link href="/" className="brand" aria-label="One for Grind home" onClick={() => setOpen(false)}>
          <BrandMark /><span className="brand-name">One for Grind</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">{navItems()}</nav>
        <div className="header-actions">
          <Link href="/search" className="search-link" aria-label="Search the hub" title="Search (Ctrl or Command + K)" onClick={() => setOpen(false)}>
            <Search size={17} strokeWidth={1.8} /><span>Search</span>
          </Link>
          <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navItems()}</nav>}
      <ReadingProgress />
    </header>
  );
}


