
import * as React from "react";
import cn from "../utils/cn";
type ButtonBaseProps = { variant?: "gold" | "outline" | "secondary"; size?: "sm"|"md"|"lg"; asChild?: boolean; href?: string; };
type ButtonProps = (React.ButtonHTMLAttributes<HTMLButtonElement> & React.AnchorHTMLAttributes<HTMLAnchorElement>) & ButtonBaseProps;
export const Button = React.forwardRef<HTMLButtonElement & HTMLAnchorElement, ButtonProps>(function Button({ className, variant="gold", size="md", asChild=false, href, ...props }, ref) {
  const variants = { gold: "bg-csulagold text-black hover:opacity-90", outline: "border border-neutral-700 hover:bg-neutral-900", secondary: "bg-neutral-800 text-white hover:bg-neutral-700" };
  const sizes = { sm: "px-3 py-1.5 text-sm rounded-md", md: "px-4 py-2 rounded-xl", lg: "px-5 py-3 text-base rounded-2xl" };
  const classes = cn("inline-flex items-center justify-center font-medium transition", variants[variant], sizes[size], className);
  if (asChild) { /* @ts-expect-error allow anchor */ return <a ref={ref as any} href={href} className={classes} {...props} />; }
  return <button ref={ref as any} className={classes} {...props} />;
});
export default Button;
