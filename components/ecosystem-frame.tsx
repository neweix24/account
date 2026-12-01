"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const serviceLinks = [
  { label: "Home", href: "/" },
  { label: "Neweix Shop", href: "https://www.neweix.com/services" },
  { label: "Eixon Wallet", href: "https://www.neweix.com/services" },
  { label: "Account", href: "/account" },
  { label: "Connect", href: "https://www.neweix.com/services" },
  { label: "Eixora", href: "https://www.neweix.com/services" },
  { label: "Neweix+", href: "https://www.neweix.com/services" },
  { label: "Explore", href: "https://www.neweix.com/services" },
  { label: "Information", href: "https://www.neweix.com/services" },
];

const bottomLinks = [
  { label: "Home", short: "Home", href: "/" },
  { label: "Shop", short: "Shop", href: "https://www.neweix.com/services" },
  { label: "Wallet", short: "Wallet", href: "https://www.neweix.com/services" },
  { label: "Account", short: "Account", href: "/account" },
];

export function EcosystemFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="site-frame">
      <header className="site-header">
        <div className="header-main">
          <Link className="brand" href="/" aria-label="Neweix home">
            <span className="brand-mark" aria-hidden="true">N</span>
            <span>Neweix</span>
          </Link>
          <nav className="header-actions" aria-label="Primary navigation">
            <Link className="connect-link" href="https://www.neweix.com/services">Connect</Link>
            <details className="menu-details">
              <summary aria-label="Open navigation menu"><span className="menu-lines" aria-hidden="true"><i /><i /><i /></span><span className="menu-label">Menu</span></summary>
              <div className="menu-popover">
                <div className="menu-heading">Neweix ecosystem</div>
                {serviceLinks.map((item) => (
                  <Link key={item.label} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
                    {item.label}<span aria-hidden="true">↗</span>
                  </Link>
                ))}
                <div className="menu-divider" />
                <Link href="/account/security">Settings &amp; security</Link>
                <Link href="/account/sessions">Sessions &amp; devices</Link>
                <Link href="/legal/terms">Terms of Service</Link>
                <Link href="/legal/privacy">Privacy Policy</Link>
              </div>
            </details>
          </nav>
        </div>
        <div className="global-search-wrap">
          <label className="global-search">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input type="search" aria-label="Search Neweix" placeholder="Search Neweix services, help and information" />
            <kbd>⌕</kbd>
          </label>
        </div>
      </header>
      <div className="page-content">{children}</div>
      <footer className="site-footer">
        <div><span className="footer-brand">Neweix</span><p>One connected ecosystem. One central Account.</p></div>
        <div className="footer-links"><Link href="https://www.neweix.com/services">Services</Link><Link href="/legal/terms">Terms</Link><Link href="/legal/privacy">Privacy</Link></div>
        <small>© {new Date().getFullYear()} Neweix. All rights reserved.</small>
      </footer>
      <nav className="bottom-nav" aria-label="Neweix services">
        {bottomLinks.map((item, index) => (
          <Link className={pathname === item.href || (item.href === "/account" && pathname.startsWith("/account")) ? "bottom-nav-item active" : "bottom-nav-item"} key={item.label} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
            <span className="bottom-nav-icon" aria-hidden="true">{["⌂", "▦", "◈", "●"][index]}</span>
            <span>{item.short}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
