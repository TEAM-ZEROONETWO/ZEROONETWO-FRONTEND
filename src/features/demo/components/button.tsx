import Link from "next/link";
import type { ComponentProps } from "react";

const VARIANTS = {
  primary: "bg-demo-primary text-white",
  outline: "border border-demo-line bg-white text-demo-title",
  gray: "bg-demo-line text-demo-title",
};

const SIZES = { sm: "h-10", md: "h-11", lg: "h-12", xl: "h-13" };

interface ButtonStyle {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
}

function buttonClass({ variant = "primary", size = "xl" }: ButtonStyle, className = "") {
  return `flex items-center justify-center rounded-md px-4 text-title whitespace-nowrap disabled:opacity-40 ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
}

export function Button({
  variant,
  size,
  className,
  ...props
}: ButtonStyle & ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={`cursor-pointer ${buttonClass({ variant, size }, className)}`}
      {...props}
    />
  );
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ButtonStyle & ComponentProps<typeof Link>) {
  return <Link className={buttonClass({ variant, size }, className)} {...props} />;
}
