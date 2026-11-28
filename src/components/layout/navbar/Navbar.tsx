"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import DesktopNav from "./DesktopNav";
import { primaryNav } from "./navData";

const mobileLinks = primaryNav.flatMap((item) =>
  item.type === "dropdown" ? item.items : [item],
);

const iconButton =
  "inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors enabled:hover:bg-surface enabled:hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-default disabled:opacity-40";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    firstLinkRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }

    const desktop = window.matchMedia("(min-width: 64rem)");
    function handleBreakpoint(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }

    desktop.addEventListener("change", handleBreakpoint);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      desktop.removeEventListener("change", handleBreakpoint);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setMenuOpen(false);
        }
      }}
      className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-6 sm:px-8 lg:h-[4.5rem] lg:px-10">
        <Link
          href="/"
          aria-label="Kanchan Ayurvedic Upachar Kendra, home"
          onClick={() => setMenuOpen(false)}
          className="inline-flex min-w-0 shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <Image
            src="/images/kanchan-logo.png"
            alt=""
            width={44}
            height={44}
            className="h-10 w-10 shrink-0 rounded-full bg-background object-contain lg:h-11 lg:w-11"
          />
          <span className="flex flex-col whitespace-nowrap leading-none">
            <span className="font-heading text-xl font-semibold tracking-[0.12em] text-primary sm:text-[1.5rem]">
              KANCHAN
            </span>
            <span className="mt-1 font-body text-[0.5rem] font-medium uppercase tracking-[0.1em] text-foreground/70 sm:text-[0.5625rem] sm:tracking-[0.14em]">
              Ayurvedic Upachar Kendra
            </span>
          </span>
        </Link>

        <DesktopNav />

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5 lg:gap-3">
          <a
            href={getWhatsAppUrl() ?? "/#contact"}
            target={getWhatsAppUrl() ? "_blank" : undefined}
            rel={getWhatsAppUrl() ? "noopener noreferrer" : undefined}
            aria-label="Contact the centre"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-3 text-sm font-semibold text-background hover:opacity-90 sm:px-4"
          >
            <MessageCircle aria-hidden="true" className="h-5 w-5" />
            <span className="hidden sm:inline">
              {getWhatsAppUrl() ? "WhatsApp" : "Inquire"}
            </span>
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className={`${iconButton} lg:hidden`}
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-border bg-background px-5 pb-6 pt-3 sm:px-8 lg:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col">
            {mobileLinks.map((item, index) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.href} className="border-b border-border">
                  <Link
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className="block rounded-sm py-4 font-body text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}

