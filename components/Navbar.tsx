"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Moments", href: "#moments" },
  { label: "How it works", href: "#how-it-works" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-paper/85 backdrop-blur-md border-b border-ink/[0.06]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-content px-6 md:px-10 h-[76px] flex items-center justify-between">
        <a
          href="#"
          className="font-display text-[19px] tracking-[0.01em] text-ink"
        >
          Afterglow
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[14.5px] text-ink-soft hover:text-ink transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#final-cta"
          className="hidden md:inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-[14px] text-paper hover:bg-ember transition-colors duration-300"
        >
          Get started
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-ink p-2 -mr-2"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-paper border-b border-ink/[0.06] px-6 pb-6 pt-2 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-[16px] text-ink-soft"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#final-cta"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex justify-center rounded-full bg-ink px-5 py-3 text-[14px] text-paper"
          >
            Get started
          </a>
        </div>
      )}
    </header>
  );
}
