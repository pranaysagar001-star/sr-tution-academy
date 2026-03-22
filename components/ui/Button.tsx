import Link from "next/link";
import { type ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "whatsapp";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const variants = {
  primary:
    "bg-gold text-navy shadow-soft hover:bg-gold-light focus-visible:outline-gold",
  secondary:
    "bg-navy text-white shadow-soft hover:bg-navy-800 focus-visible:outline-navy",
  outline:
    "border border-neutral-300 bg-white text-navy hover:border-navy/30 hover:bg-neutral-50 focus-visible:outline-navy",
  whatsapp:
    "border border-[#25D366]/50 bg-white text-[#128C7E] hover:border-[#25D366] hover:bg-[#25D366]/5 focus-visible:outline-[#25D366]",
};

function isExternal(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
  type = "button",
  onClick,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    if (isExternal(href)) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          onClick={onClick}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
