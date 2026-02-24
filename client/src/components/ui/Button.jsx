import React from "react";

export default function Button({ as:Comp="button", variant="primary", className="", ...props }){
  const base = "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition active:scale-[.99] disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-primary text-primary-fg hover:opacity-95 shadow-soft",
    ghost: "bg-transparent hover:bg-muted border border-border",
    soft: "bg-muted hover:opacity-95",
    danger: "bg-red-600 text-white hover:opacity-95"
  };
  return <Comp className={`${base} ${variants[variant]||variants.primary} ${className}`} {...props} />;
}
