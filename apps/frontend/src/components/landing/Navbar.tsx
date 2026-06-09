'use client';

import { useState } from 'react';
import { BrandIcon } from '@/components/brand/BrandIcon';
import { Button } from '@/components';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Our Team', href: '#doctors' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Book Now', href: '#appointment' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass" role="navigation" aria-label="Main navigation">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <a href="/" className="flex items-center gap-2 cursor-pointer" aria-label="BrightSmile Dental home">
          <BrandIcon sizePx={36} />
          <span className="text-lg font-bold text-foreground">BrightSmile</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <Button asChild size="sm" className="cursor-pointer">
            <a href="#appointment">Book Appointment</a>
          </Button>
        </div>

        <button
          type="button"
          className="md:hidden text-foreground cursor-pointer p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border px-4 pb-4 pt-2 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer py-2"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button asChild size="sm" className="cursor-pointer w-full">
            <a href="#appointment" onClick={() => setMobileOpen(false)}>Book Appointment</a>
          </Button>
        </div>
      )}
    </nav>
  );
}