"use client";

import Link from "next/link";
import { Instagram, Linkedin, Github, MessageCircle, Mail } from "lucide-react";
import { CopyButton } from "./CopyButton";
import { ShareButton } from "./ShareButton";
import { LocalTime } from "./LocalTime";

interface FooterProps {
  copy: {
    name: string;
    place: string;
    shareAria: string;
    copyAllAria: string;
    liveLabel: string;
    updatedLabel: string;
    privacyPolicy: string;
    termsOfService: string;
    aria: {
      instagram: string;
      linkedin: string;
      github: string;
      whatsapp: string;
      email: string;
    };
  };
  clipboard: {
    copyAria: (name: string) => string;
    copied: string;
    copyEmailAria: string;
    emailCopied: string;
    allCopied: string;
    pageCopied: string;
  };
  /** plain-text directory of every product link, for the copy-all action */
  allLinksText: string;
}

interface SocialLink {
  href: string;
  label: string;
  /** "me" marks profile URLs that identify the same person (rel="me") */
  me?: boolean;
  icon: React.ComponentType<{
    size?: number;
    strokeWidth?: number;
    className?: string;
    "aria-hidden"?: boolean | "true" | "false";
  }>;
}

/**
 * Minimal footer: the name, the year, and the socials, plus small
 * utility actions (copy email, copy every link, share). Sits flush at
 * the bottom (mt-auto on the layout).
 */
export function Footer({ copy, clipboard, allLinksText }: FooterProps) {
  const socials: SocialLink[] = [
    { href: "https://instagram.com/aryarizky04", label: copy.aria.instagram, icon: Instagram, me: true },
    { href: "https://www.linkedin.com/in/aryarizkyardhipratama/", label: copy.aria.linkedin, icon: Linkedin, me: true },
    { href: "https://github.com/algojogacor", label: copy.aria.github, icon: Github, me: true },
    { href: "https://wa.me/6208999021644", label: copy.aria.whatsapp, icon: MessageCircle },
    { href: "mailto:aryarizkyardhipratama@gmail.com", label: copy.aria.email, icon: Mail },
  ];

  return (
    <footer className="mt-auto border-t border-ink/10 bg-surface pb-[env(safe-area-inset-bottom,0px)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-8 sm:px-8 sm:py-10">
        {/* Main row: Brand + Live status on left, Socials + Actions on right */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-ink/50">
            <span className="inline-flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight text-ink">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rotate-45 bg-action"
              />
              {copy.name}
            </span>
            <span suppressHydrationWarning>{new Date().getFullYear()}</span>
            <span aria-hidden="true" className="hidden text-ink/25 sm:inline">
              ·
            </span>
            <span>{copy.place}</span>
            <span aria-hidden="true" className="text-ink/25">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                title={copy.liveLabel}
                className="relative flex h-1.5 w-1.5"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/50 [animation-duration:2.4s]" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-600" />
              </span>
              <span className="sr-only">{copy.liveLabel}: </span>
              <LocalTime /> WIB
            </span>
            <span aria-hidden="true" className="text-ink/25">
              ·
            </span>
            <span className="text-ink/40">{copy.updatedLabel}</span>
          </div>

          <nav aria-label="Social links and actions" className="flex items-center">
            <ul className="flex flex-wrap items-center gap-1 sm:gap-1.5">
              {socials.map(({ href, label, icon: Icon, me }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel={me ? "me noopener noreferrer" : "noopener noreferrer"}
                    aria-label={label}
                    title={label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-ink/55 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-base hover:text-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action active:translate-y-0 sm:h-10 sm:w-10"
                  >
                    <Icon size={18} strokeWidth={1.75} aria-hidden={true} />
                  </a>
                </li>
              ))}
              <li aria-hidden="true" className="mx-1 h-5 w-px bg-ink/15" />
              <li>
                <ShareButton
                  ariaLabel={copy.shareAria}
                  fallbackToast={clipboard.pageCopied}
                />
              </li>
              <li>
                <CopyButton
                  value={allLinksText}
                  ariaLabel={copy.copyAllAria}
                  successMessage={clipboard.allCopied}
                />
              </li>
              <li>
                <CopyButton
                  value="aryarizkyardhipratama@gmail.com"
                  ariaLabel={clipboard.copyEmailAria}
                  successMessage={clipboard.emailCopied}
                />
              </li>
            </ul>
          </nav>
        </div>

        {/* Bottom subtle legal row */}
        <div className="flex flex-col gap-2 border-t border-ink/8 pt-4 text-xs text-ink/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 font-medium">
            <Link
              href="/privacy"
              className="transition-colors duration-200 hover:text-action hover:underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
            >
              {copy.privacyPolicy}
            </Link>
            <span aria-hidden="true" className="text-ink/25">
              ·
            </span>
            <Link
              href="/terms"
              className="transition-colors duration-200 hover:text-action hover:underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
            >
              {copy.termsOfService}
            </Link>
          </div>

          <p className="text-ink/40">
            Arya Rizky Ardhi Pratama · Independent Products
          </p>
        </div>
      </div>
    </footer>
  );
}
