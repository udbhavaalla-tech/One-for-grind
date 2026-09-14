"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const navLinks = [
  { name: 'Learn', href: '/learn' },
  { name: 'Build', href: '/build' },
  { name: 'Earn', href: '/earn' },
  { name: 'Invest', href: '/invest' },
  { name: 'Opportunities', href: '/opportunities' },
  { name: 'Tools', href: '/tools' },
  { name: 'Resources', href: '/resources' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      router.push(`/search?q=${encodeURIComponent((e.target as HTMLInputElement).value)}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-bold tracking-tighter text-foreground group">
              <span className="text-primary group-hover:text-secondary transition-colors">ONE</span> FOR <span className="text-primary group-hover:text-secondary transition-colors">GRIND</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="relative ml-4">
              <input
                type="text"
                placeholder="Search resources..."
                onKeyDown={handleSearch}
                className="bg-surface border border-border text-sm rounded-full px-4 py-1 w-48 focus:outline-none focus:border-primary transition-all"
              />
              <span className="absolute right-3 top-1.5 text-muted text-xs">⌘K</span>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-muted hover:text-primary transition-colors"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-surface border-b border-border">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-muted hover:text-primary hover:bg-background transition-all"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-3 py-2">
              <input
                type="text"
                placeholder="Search..."
                onKeyDown={handleSearch}
                className="w-full bg-background border border-border text-sm rounded-md px-3 py-2 focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
