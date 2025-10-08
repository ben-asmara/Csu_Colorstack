
import * as React from "react";
import cn from "../utils/cn";
export function Badge({ className, variant="gold", ...props }: React.HTMLAttributes<HTMLSpanElement> & { variant?: "gold"|"secondary"|"outline" }) {
  const variants = { gold: "bg-csulagold text-black", secondary: "bg-neutral-800 text-white", outline: "border border-neutral-700" };
  return <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", variants[variant], className)} {...props} />;
}
