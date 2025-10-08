
import * as React from "react";
import cn from "../utils/cn";
export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn("w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-white placeholder-neutral-400 outline-none focus:ring-2 focus:ring-csulagold/60", className)} {...props} />;
}
