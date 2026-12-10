"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { asset, navigation } from "@/lib/site";
import { BrainMesh, BrainOutline } from "./agent-glyph";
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
            <svg viewBox="6 4 66 74" fill="none" className="agent-glyph">
              <BrainOutline />
              <g strokeWidth="1.25">
                <path
                  d="M17 38Q29 28 41 30Q50 31 59 38Q50 47 41 45Q28 44 17 38Z"
                  fill="var(--surface)"
                />
                <path
                  d="M21 40.7 18.5 44l4.2-2.3Zm5.3 2.4-1.8 3.7 4-2.9Zm5.6 1.5-.8 4 3.6-3.5Zm5.4.9-.1 4.1 3-3.9Zm5.3.2 1 4 2.1-4Zm5.3-.5 2 3.8 1.1-4.4Zm5-1.5 2.8 3.2-.1-4.5Zm4.3-2.5 3.4 2.4-1-4.3Z"
                  fill="var(--ink)"
                  stroke="var(--ink)"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M17 38Q29 28 41 30l-11 4-7 5Z" fill="var(--ink)" stroke="none" />
                <path
                  d="M44.5 30.5c-4 0-6.4 3-6 6.5.2 2.3 2.5 4.2 3.3 5.9.4.8.4 1.6.4 2.6h5.2c0-1 .1-1.8.5-2.6.8-1.7 3-3.6 3.3-5.9.4-3.5-2.1-6.5-6.7-6.5Z"
                  fill="var(--blue)"
                />
                <path d="M42.2 44.8h5.2m-5 1.7h4.8" fill="none" />
                <ellipse cx="45.5" cy="36" rx="1.8" ry="2.7" fill="var(--ink)" stroke="none" />
                <circle cx="46.1" cy="34.9" r="0.65" fill="var(--surface)" stroke="none" />
              </g>
              <BrainMesh />
            </svg>
          </span>
          <Image
            className="project-wordmark"
            src={asset("/images/openvoltron-wordmark.png")}
            width={1080}
            height={312}
            alt="OpenVoltron"
            priority
          />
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
