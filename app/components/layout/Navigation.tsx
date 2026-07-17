"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { track } from "@/app/lib/analytics";

const links = [
  ["Services", "/#services"], ["Work", "/work"], ["Process", "/#process"], ["About", "/about"], ["Contact", "/contact"],
] as const;

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
    <Link href="/" className="brand" aria-label="Harshdeep Singh home"><span>HS</span><span className="brand-copy">Harshdeep Singh<small>Digital growth partner</small></span></Link>
    <button className="menu-button" type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}><span className="sr-only">Toggle navigation</span><i /><i /></button>
    <nav id="primary-navigation" aria-label="Primary navigation" className={open ? "is-open" : ""}>
      {links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      <Link href="/contact" className="nav-cta" onClick={() => { setOpen(false); track("hero_cta_click", { location: "navigation" }); }}>Start a project</Link>
    </nav>
  </header>;
}

