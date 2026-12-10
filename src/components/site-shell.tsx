"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AgentGlyph } from "./agent-glyph";
import { asset, navigation } from "@/lib/site";
import { usePreferences, useText } from "./preferences";

export function Arrow() {
  return (
    <span aria-hidden="true" className="arrow">
      ↗
    </span>
  );
}

export function Header() {
  const path = usePathname();
  const t = useText();
  const { language, theme, setLanguage, setTheme } = usePreferences();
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
        {t("Skip to content", "跳到正文")}
      </a>
      <header className="site-header">
        <Link href="/" className="project-brand" onClick={() => setOpen(false)}>
          <span className="project-mark" aria-hidden="true">
            <Image
              src={asset("/images/voltron-eye.webp")}
              width={534}
              height={244}
              alt=""
              priority
            />
            <AgentGlyph id="brain" />
          </span>
          OpenVoltron
        </Link>
        <div className="header-right">
          <nav
            id="main-navigation"
            className={`main-nav ${open ? "is-open" : ""}`}
            aria-label={t("Main navigation", "主导航")}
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
                {item[language]}
              </Link>
            ))}
          </nav>
          <div className="preferences">
            <button
              className="language-button"
              onClick={() => setLanguage(language === "en" ? "zh" : "en")}
              aria-label={t("Switch to Chinese", "Switch to English")}
              lang={language === "en" ? "zh" : "en"}
            >
              {language === "en" ? "中" : "EN"}
            </button>
            <button
              className="theme-button"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              aria-label={t(
                theme === "light" ? "Switch to dark theme" : "Switch to light theme",
                theme === "light" ? "切换深色" : "切换浅色",
              )}
            >
              <span className="theme-symbol" aria-hidden="true" />
            </button>
          </div>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="main-navigation"
            aria-label={t(open ? "Close menu" : "Open menu", open ? "关闭菜单" : "打开菜单")}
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
        OpenVoltron
        <span className="small-star" aria-hidden="true">
          ✳
        </span>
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
