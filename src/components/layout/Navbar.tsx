"use client";
import React, { useEffect, useRef, useState } from "react";
import { MenuIcon } from "lucide-react";
import { Sheet, SheetTrigger, SheetContent, SheetClose, SheetTitle } from "@/components/ui/sheet";
import Link from "next/link";
import { site } from "@/lib/siteConfig";

const linkClass =
  "relative inline-flex flex-col items-center border-b-2 border-transparent [@media(hover:hover)]:hover:border-current transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

const sheetLinkClass =
  "relative inline-flex flex-col items-center border-b-2 border-transparent text-[15px] [@media(hover:hover)]:hover:border-cocoa transition-colors duration-200";

const SECTION_LINKS = [
  { href: "/#about", id: "about", label: "About" },
  { href: "/#experience-section", id: "experience-section", label: "Experience" },
  { href: "/#projects", id: "projects", label: "Projects" },
];

const MIN_SCROLL_DELTA = 4;

const Navbar = () => {
  const headerRef = useRef<HTMLElement>(null);
  const holdHiddenRef = useRef(false);
  const holdTimerRef = useRef<number | undefined>(undefined);
  const [menuOpen, setMenuOpen] = useState(false);

  const setHidden = (hidden: boolean) => {
    const header = headerRef.current;
    if (!header) return;
    if (hidden) header.dataset.hidden = "";
    else delete header.dataset.hidden;
  };

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const header = headerRef.current;
      if (!header) return;
      const y = Math.max(window.scrollY, 0);
      if (y <= header.offsetHeight) {
        setHidden(false);
        lastY = y;
        return;
      }
      const delta = y - lastY;
      if (Math.abs(delta) < MIN_SCROLL_DELTA) return;
      lastY = y;
      if (delta > 0) setHidden(true);
      else if (!holdHiddenRef.current) setHidden(false);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (window.location.pathname !== "/") {
      return;
    }
    e.preventDefault();
    holdHiddenRef.current = true;
    setHidden(true);
    const release = () => {
      holdHiddenRef.current = false;
    };
    if ("onscrollend" in window) window.addEventListener("scrollend", release, { once: true });
    window.clearTimeout(holdTimerRef.current);
    holdTimerRef.current = window.setTimeout(release, 1500);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      ref={headerRef}
      onFocus={() => setHidden(false)}
      className="mock-host sticky top-0 z-40 bg-[inherit] transition-transform duration-[250ms] ease-out-strong data-[hidden]:-translate-y-full data-[hidden]:duration-200 motion-reduce:transition-opacity motion-reduce:data-[hidden]:pointer-events-none motion-reduce:data-[hidden]:!translate-y-0 motion-reduce:data-[hidden]:opacity-0"
    >
      <div className="mock-frame flex items-center justify-between p-[calc(20*var(--u))] lg:px-[calc(48*var(--u))] lg:py-[calc(26*var(--u))]">
        <Link href="/" className="font-serif text-[calc(26*var(--u))] leading-none no-underline">
          VB<span className="text-cherry">.</span>
          <span className="sr-only"> Vinh Bui, home</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden gap-[calc(28*var(--u))] text-[calc(16*var(--u))] leading-normal lg:flex">
          {SECTION_LINKS.map((link) => (
            <Link key={link.id} href={link.href} onClick={(e) => scrollToSection(e, link.id)} className={linkClass}>
              {link.label}
            </Link>
          ))}
          <Link href={site.resume} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Resume
          </Link>
        </nav>

        {/* Mobile Menu (Sheet) */}
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <button
              className="-mr-[calc(8*var(--u))] grid h-[calc(40*var(--u))] min-h-11 w-[calc(40*var(--u))] min-w-11 place-items-center lg:hidden"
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
                    <Link
                      href={link.href}
                      onClick={(e) => {
                        setMenuOpen(false);
                        scrollToSection(e, link.id);
                      }}
                      className={sheetLinkClass}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link href={site.resume} target="_blank" rel="noopener noreferrer" className={sheetLinkClass}>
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
