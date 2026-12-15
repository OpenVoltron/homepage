"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { asset, navigation } from "@/lib/site";
import { ProjectMark } from "./agent-glyph";
import { usePreferences } from "./preferences";

export function Arrow() {
  return (
    <span aria-hidden="true" className="arrow">
      ↗
    </span>
  );
}

export function Header() {
  const path = usePathname();
  const { theme, setTheme } = usePreferences();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <Link href="/" className="project-brand" onClick={() => setOpen(false)}>
          <span className="project-mark" aria-hidden="true">
            <ProjectMark />
          </span>
          <span className="project-wordmark">OpenVoltron</span>
        </Link>
        <div className="header-right">
          <nav
            id="main-navigation"
            className={`main-nav ${open ? "is-open" : ""}`}
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  path === item.href || path === item.href.slice(0, -1) ? "page" : undefined
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="preferences">
            <button
              className="theme-button"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            >
              <span className="theme-symbol" aria-hidden="true" />
            </button>
          </div>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="main-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <Link className="footer-wordmark" href="/">
        <Image
          src={asset("/images/openvoltron-wordmark.png")}
          width={1080}
          height={312}
          alt="OpenVoltron"
        />
      </Link>
      <a href="https://bigscity.ai/" className="lab-brand" aria-label="BIGSCity AI">
        <Image
          className="lab-light"
          src={asset("/images/bigs-logo.webp")}
          width={286}
          height={100}
          alt="BIGSCITY.AI"
        />
        <Image
          className="lab-dark"
          src={asset("/images/bigs-logo-dark.webp")}
          width={286}
          height={100}
          alt=""
          aria-hidden="true"
        />
      </a>
    </footer>
  );
}
