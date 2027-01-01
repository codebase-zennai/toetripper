import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "light" | "secondary";

const variantClass: Record<Variant, string> = {
  primary: "tt-btn tt-btn-primary",
  light: "tt-btn tt-btn-light",
  secondary: "tt-btn tt-btn-secondary",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
};

type ButtonAsButton = CommonProps & {
  href?: undefined;
  type?: "button" | "submit";
  onClick?: () => void;
};

export default function Button(props: ButtonAsLink | ButtonAsButton) {
  const { children, variant = "primary", className = "" } = props;
  const cls = `${variantClass[variant]} ${className}`.trim();

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={cls}>
        {children}
      </Link>
    );
  }

  const { type = "button", onClick } = props as ButtonAsButton;
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
