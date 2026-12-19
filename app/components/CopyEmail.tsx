"use client";

import { useEffect, useRef, useState } from "react";
import SocialIcon from "./SocialIcon";

/**
 * The mail icon beside GitHub and LinkedIn. A plain click copies the address and turns the icon into a check for a
 * moment; modifier-clicks, no clipboard access, or a failed copy fall through to the normal mailto link.
 */
export default function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const href = `mailto:${email}`;
  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !navigator.clipboard) return;
    e.preventDefault();
    navigator.clipboard.writeText(email).then(
      () => {
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 1800);
      },
      () => {
        window.location.href = href;
      },
    );
  };

  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={`Copy email address ${email}`}
      title={copied ? "Copied" : `Copy ${email}`}
      className={`${className} ${copied ? "text-accent" : ""}`}
    >
      <SocialIcon name={copied ? "check" : "mail"} />
      <span aria-live="polite" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </a>
  );
}
