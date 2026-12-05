"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand-link" href="/" aria-label="Vatatu Limited home" onClick={closeMenu}>
          <Image
            src="/logo/vatatu-logo-reversed.svg"
            alt="Vatatu Limited"
            className="brand-logo"
            width={123}
            height={42}
            priority
          />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>

        <nav
          id="site-nav"
          className={`site-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Primary navigation"
        >
          <Link href="/#working-on" onClick={closeMenu}>
            What we&apos;re working on
          </Link>
          <Link href="/#work" onClick={closeMenu}>
            Selected work
          </Link>
          <Link href="/#why-vatatu" onClick={closeMenu}>
            Why Vatatu
          </Link>
          <Link href="/#contact" className="nav-cta" onClick={closeMenu}>
            Get in touch
          </Link>
        </nav>
      </div>
    </header>
  );
}
