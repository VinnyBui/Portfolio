"use client";
import React from "react";
import { MenuIcon } from "lucide-react";
import { Sheet, SheetTrigger, SheetContent, SheetClose, SheetTitle } from "@/components/ui/sheet";
import Link from "next/link";

const linkClass =
  "relative inline-flex flex-col items-center border-b-2 border-transparent hover:border-cocoa transition-all duration-300";

const sheetLinkClass =
  "relative inline-flex flex-col items-center border-b-2 border-transparent text-[15px] hover:border-cocoa transition-all duration-300";

const SECTION_LINKS = [
  { href: "/#about", id: "about", label: "About" },
  { href: "/#experience-section", id: "experience-section", label: "Experience" },
];

const Navbar = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (window.location.pathname !== "/") {
      return;
    }
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="mock-host text-cocoa">
      <div className="mock-frame flex items-center justify-between p-[calc(20*var(--u))] lg:px-[calc(48*var(--u))] lg:py-[calc(26*var(--u))]">
        <Link href="/" className="font-serif text-[calc(26*var(--u))] leading-none no-underline">
          VB<span className="text-cherry">.</span>
          <span className="sr-only"> Vinh Bui, home</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden gap-[calc(28*var(--u))] text-[calc(15*var(--u))] leading-normal lg:flex">
          {SECTION_LINKS.map((link) => (
            <Link key={link.id} href={link.href} onClick={(e) => scrollToSection(e, link.id)} className={linkClass}>
              {link.label}
            </Link>
          ))}
          <Link href="/projects" className={linkClass}>
            Projects
          </Link>
          <Link href="/RESUME.pdf" target="_blank" rel="noopener noreferrer" className={linkClass}>
            Resume
          </Link>
        </nav>

        {/* Mobile Menu (Sheet) */}
        <Sheet>
          <SheetTrigger asChild>
            <button
              className="-mr-[calc(8*var(--u))] grid h-[calc(40*var(--u))] w-[calc(40*var(--u))] place-items-center lg:hidden"
              aria-label="Open menu"
            >
              <MenuIcon strokeWidth={1.8} className="h-[calc(24*var(--u))] w-[calc(24*var(--u))]" />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="fixed left-0 top-0 h-full w-[200px] border-r border-line bg-cream text-cocoa shadow-lg">
            <div className="mt-4 flex flex-col items-start">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <nav className="mt-6 flex flex-col gap-6">
                {SECTION_LINKS.map((link) => (
                  <SheetClose asChild key={link.id}>
                    <Link href={link.href} onClick={(e) => scrollToSection(e, link.id)} className={sheetLinkClass}>
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link href="/projects" className={sheetLinkClass}>
                    Projects
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link href="/RESUME.pdf" target="_blank" rel="noopener noreferrer" className={sheetLinkClass}>
                    Resume
                  </Link>
                </SheetClose>
              </nav>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Navbar;
