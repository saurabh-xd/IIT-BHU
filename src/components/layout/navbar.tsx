"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Courses", href: "#courses" },
    { name: "Fees", href: "#fees" },
    { name: "Placements", href: "#placements" },
    { name: "Gallery", href: "#gallery" },
  ];

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16  items-center justify-between md:px-6 px-2">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold md:text-xl text-lg tracking-tight text-blue-900"
        >
          <GraduationCap className="h-6 w-6 text-blue-600" />
          <span>IIT BHU</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-blue-600 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center">
          <Button size="sm" className="rounded-full px-6 cursor-pointer">
            Apply Now
          </Button>
        </div>

        <button
          className="md:hidden flex items-center p-2 text-slate-600 hover:text-blue-600 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ?
            <X className="h-6 w-6" />
          : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute top-16 left-0 w-full border-b bg-white p-6 shadow-lg md:hidden animate-in slide-in-from-top-2">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className="text-base font-medium text-slate-600 hover:text-blue-600 transition-colors block py-2 border-b border-slate-50 last:border-0"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 mt-2 border-t border-slate-100">
              <Button
                size="lg"
                className="w-full rounded-full"
                onClick={handleLinkClick}
              >
                Apply Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
