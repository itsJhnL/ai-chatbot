import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "quiet";
};

const variants = {
  primary: "bg-stone-900 text-white hover:bg-stone-700 focus-visible:outline-stone-900",
  secondary: "border border-stone-300 bg-white text-stone-800 hover:bg-stone-100 focus-visible:outline-stone-900",
  quiet: "text-stone-700 hover:bg-stone-100 focus-visible:outline-stone-900",
};

export function Button({ className = "", children, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex min-h-10 items-center justify-center rounded-lg px-4 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
