"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NewsletterForm } from "@/components/interactive";

const navLinks = [
  { label: "Discover", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Stays", href: "/stays" },
  { label: "Experiences", href: "/experiences" },
  { label: "Journal", href: "/journal" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 36);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const cursor = document.querySelector<HTMLElement>(".custom-cursor");
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;
    const moveCursor = (event: MouseEvent) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };
    const onHover = (event: MouseEvent) => {
      if ((event.target as HTMLElement).closest("a, button, input, select")) cursor.classList.add("cursor-active");
      else cursor.classList.remove("cursor-active");
    };
    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", onHover);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", onHover);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div className="loading-screen" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.55 }}>
            <span className="brand-mark">V</span>
            <span className="loading-wordmark">VELORA</span>
            <span className="loading-rule"><i /></span>
            <span className="loading-tagline">THE WORLD, BEYOND ORDINARY</span>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="custom-cursor" aria-hidden="true" />
      <header className={`site-header${isHome ? " home-header" : ""}${scrolled ? " is-scrolled" : ""}`}>
        <Link className="wordmark" href="/" aria-label="Velora home">
          <span>V</span><b>VELORA</b>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link className={pathname === link.href ? "current" : ""} href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link className="header-cta" href="/destinations">
          <span>Explore the world</span><ArrowUpRight size={15} />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mobile-menu-inner">
              <span className="eyebrow eyebrow-light">A WORLD OF YOUR OWN</span>
              {navLinks.map((link, index) => (
                <motion.div key={link.href} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
                  <Link href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<ArrowUpRight size={22} /></Link>
                </motion.div>
              ))}
              <p>The World, Beyond Ordinary.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.main>
      </AnimatePresence>

      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand-block">
          <Link className="footer-wordmark" href="/"><span>V</span> VELORA</Link>
          <p>Some journeys change<br />the way you see everything.</p>
          <span className="footer-coordinates">36° 07′ N &nbsp; 115° 10′ W</span>
        </div>
        <div className="footer-nav-block">
          <span className="footer-label">FIND YOUR ELSEWHERE</span>
          <div className="footer-links">
            {navLinks.slice(1).map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
            <Link href="/about">Our story</Link>
          </div>
        </div>
        <div className="footer-newsletter">
          <span className="footer-label">LET THE WORLD FIND YOU</span>
          <p>Notes from somewhere beautiful. No noise, just wonder.</p>
          <NewsletterForm dark />
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 VELORA. ALL JOURNEYS RESERVED.</span>
        <span>INDEPENDENTLY CURATED · ALWAYS PERSONAL</span>
        <div className="footer-socials">
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight size={11} /></a>
          <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">PINTEREST <ArrowUpRight size={11} /></a>
        </div>
      </div>
    </footer>
  );
}
