
import * as React from "react";
import cn from "../utils/cn";
export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn("w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-white placeholder-neutral-400 outline-none focus:ring-2 focus:ring-csulagold/60", className)} {...props} />;
}
