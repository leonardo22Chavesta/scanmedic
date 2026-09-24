import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "light";
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60";

const styles = {
  primary: "bg-brand text-white hover:bg-navy",
  secondary: "border border-slate-200 bg-white text-navy hover:border-teal-deep hover:bg-ice",
  light: "bg-white text-navy hover:bg-teal",
};

export function Button({ variant = "primary", className, children, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(base, styles[variant], className)} {...props}>
      {children}
    </button>
  );
}
