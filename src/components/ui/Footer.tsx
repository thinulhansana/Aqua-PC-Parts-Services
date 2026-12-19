"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  SITE_NAME,
  SITE_LOCATION,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
  SITE_EMAIL,
  SITE_EMAIL_HREF,
  SITE_WHATSAPP_URL,
  SITE_FACEBOOK_URL,
  SITE_INSTAGRAM_URL,
  SITE_TIKTOK_URL,
  SITE_TELEGRAM_URL,
  SITE_MAPS_URL,
  SITE_HOURS,
  LOGO_SRC,
  FOOTER_LINKS,
  TRUST_BADGES,
  TECH_SPECS_LINE,
} from "@/lib/constants";

function FooterLinkColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <div>
      <h3 className="font-syne text-[var(--text-lg)] text-[var(--color-text)] mb-4">{title}</h3>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => {
          const isExternal = link.href.startsWith("http");
          const isPartsSite = link.href.includes("aqua-pc-parts");
          return (
            <li key={link.href}>
              {isExternal || isPartsSite ? (
                <a
                  href={link.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="text-[var(--text-base)] text-[var(--color-text-muted)] hover:text-[var(--color-cyan)] transition-colors inline-flex items-center gap-1.5 group"
                >
                  <span>{link.label}</span>
                  <span className="material-symbols-outlined text-[14px] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
                    open_in_new
                  </span>
                </a>
              ) : (
                <Link
                  href={link.href}
                  className="text-[var(--text-base)] text-[var(--color-text-muted)] hover:text-[var(--color-cyan)] transition-colors relative inline-block group py-0.5"
                >
                  <span>{link.label}</span>
                  <span className="absolute left-0 bottom-0 h-px w-0 bg-[var(--color-cyan)] group-hover:w-full transition-all duration-300" />
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Footer() {
  const contactChannels = [
    {
      name: "WhatsApp Inquiry",
      href: SITE_WHATSAPP_URL,
      external: true,
      iconType: "whatsapp",
      color: "hover:text-[var(--color-wa)] hover:border-[var(--color-wa)]/40",
    },
    {
      name: "Facebook Page (@aquapcsolutions)",
      href: SITE_FACEBOOK_URL,
      external: true,
      iconType: "facebook",
      color: "hover:text-[#1877F2] hover:border-[#1877F2]/40",
    },
    {
      name: "Instagram Profile (@aquapcsolutions)",
      href: SITE_INSTAGRAM_URL,
      external: true,
      iconType: "instagram",
      color: "hover:text-[#E1306C] hover:border-[#E1306C]/40",
    },
    {
      name: "TikTok Channel (@aquapcsolutions)",
      href: SITE_TIKTOK_URL,
      external: true,
      iconType: "tiktok",
      color: "hover:text-[#EE1D52] hover:border-[#EE1D52]/40",
    },
    {
      name: "Telegram Stock Channel (@aquapcsolutions)",
      href: SITE_TELEGRAM_URL,
      external: true,
      iconType: "telegram",
      color: "hover:text-[#229ED9] hover:border-[#229ED9]/40",
    },
    {
      name: `Call ${SITE_PHONE_DISPLAY}`,
      href: SITE_PHONE_HREF,
      external: false,
      icon: "call",
      color: "hover:text-[var(--color-cyan)] hover:border-[var(--color-cyan)]/40",
    },
    {
      name: `Email ${SITE_EMAIL}`,
      href: SITE_EMAIL_HREF,
      external: false,
      icon: "mail",
      color: "hover:text-[var(--color-emerald)] hover:border-[var(--color-emerald)]/40",
    },
    {
      name: `Maps — ${SITE_LOCATION}`,
      href: SITE_MAPS_URL,
      external: true,
      icon: "location_on",
      color: "hover:text-[var(--color-cyan)] hover:border-[var(--color-cyan)]/40",
    },
  ];

  return (
    <footer className="relative bg-[var(--color-abyss)] border-t border-[var(--color-border)] overflow-hidden">
      {/* Subtle Top Luminous Hairline */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--color-cyan)]/45 to-transparent pointer-events-none" />

      {/* ── Main Footer Content ── */}
      <div className="max-w-[1440px] mx-auto px-[var(--container-gutter)] pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand & Direct Workshop Contact Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src={LOGO_SRC}
                alt={`${SITE_NAME} logo`}
                width={36}
                height={36}
                className="rounded-lg"
              />
              <span className="font-syne text-[var(--text-lg)] text-[var(--color-text)]">
                {SITE_NAME}
              </span>
            </Link>
            <p className="text-[var(--text-base)] text-[var(--color-text-muted)] max-w-sm mb-5">
              Certified Grade-A PC parts, custom gaming builds, thermal &amp; liquid cooling, and board-level repair diagnostics in{" "}
              <span className="text-[var(--color-text)] font-medium">{SITE_LOCATION}</span>.
            </p>

            {/* Quick Contact Channels */}
            <div className="flex items-center gap-3 mb-6">
              {contactChannels.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={`w-9 h-9 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] ${item.color}`}
                  aria-label={item.name}
                  title={item.name}
                >
                  {item.iconType === "whatsapp" ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  ) : item.iconType === "facebook" ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
                    </svg>
                  ) : item.iconType === "instagram" ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  ) : item.iconType === "tiktok" ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68 6.34 6.34 0 0 0 9.34 22a6.33 6.33 0 0 0 6.33-6.32V8.9a8.28 8.28 0 0 0 4.84 1.56V7.03a4.78 4.78 0 0 1-.92-.34z" />
                    </svg>
                  ) : item.iconType === "telegram" ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                    </svg>
                  ) : (
                    <span className="material-symbols-outlined text-[18px]">
                      {item.icon}
                    </span>
                  )}
                </a>
              ))}
            </div>

            {/* Verified Workshop Details */}
            <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] max-w-sm flex flex-col gap-2 text-[var(--text-sm)]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[var(--text-xs)] text-[var(--color-cyan)] uppercase tracking-wider">
                  Workshop &amp; Hours
                </span>
                <span className="font-mono text-[10px] text-[var(--color-emerald)] uppercase">
                  {SITE_LOCATION}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[var(--color-text-muted)]">
                <span>Mon – Fri</span>
                <span className="font-mono text-[var(--text-xs)] text-[var(--color-text)]">
                  {SITE_HOURS.weekdays}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[var(--color-text-muted)]">
                <span>Saturday</span>
                <span className="font-mono text-[var(--text-xs)] text-[var(--color-text)]">
                  {SITE_HOURS.saturday}
                </span>
              </div>
              <div className="pt-2 mt-1 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2">
                <a
                  href={SITE_PHONE_HREF}
                  className="font-mono text-[var(--text-xs)] text-[var(--color-cyan)] hover:underline"
                >
                  {SITE_PHONE_DISPLAY}
                </a>
                <a
                  href={SITE_EMAIL_HREF}
                  className="font-mono text-[11px] text-[var(--color-text-muted)] hover:text-[var(--color-cyan)] transition-colors truncate"
                >
                  {SITE_EMAIL}
                </a>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          <FooterLinkColumn
            title={FOOTER_LINKS.products.title}
            links={FOOTER_LINKS.products.links}
          />
          <FooterLinkColumn
            title={FOOTER_LINKS.services.title}
            links={FOOTER_LINKS.services.links}
          />
          <FooterLinkColumn
            title={FOOTER_LINKS.company.title}
            links={FOOTER_LINKS.company.links}
          />
        </div>
      </div>

      {/* ── Trust Badges ── */}
      <div className="border-t border-[var(--color-border)]">
        <div className="max-w-[1440px] mx-auto px-[var(--container-gutter)] py-6">
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
            {TRUST_BADGES.map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-2 text-[var(--color-text-muted)]/70"
              >
                <span className="material-symbols-outlined text-[16px] text-[var(--color-cyan)]/60">
                  verified
                </span>
                <span className="font-mono text-[var(--text-xs)] uppercase tracking-wider">
                  {badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-[var(--color-border)]/10">
        <div className="max-w-[1440px] mx-auto px-[var(--container-gutter)] py-5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-3 text-[var(--text-sm)] text-[var(--color-text-muted)]/60">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-2">
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] font-mono text-[var(--text-xs)] uppercase tracking-wider text-[var(--color-text-muted)] hover:text-[var(--color-cyan)] hover:border-[var(--color-cyan)]/40 transition-colors"
                title="Founder Admin Console"
              >
                <span className="material-symbols-outlined text-[14px]">
                  admin_panel_settings
                </span>
                <span>Admin</span>
              </Link>
              <span
                className="hidden sm:inline text-[var(--color-border)]"
                aria-hidden="true"
              >
                •
              </span>
              <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
            </div>
            <p className="font-mono text-[var(--text-xs)] tracking-wider text-center lg:text-right">
              {TECH_SPECS_LINE}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}