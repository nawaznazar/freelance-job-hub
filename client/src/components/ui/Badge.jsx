import React from "react";

export default function Badge({ tone="default", className="", children }){
  const tones = {
    default: "bg-muted text-fg border-border",
    success: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
    warn: "bg-amber-500/15 text-amber-300 border-amber-500/25",
    info: "bg-blue-500/15 text-blue-300 border-blue-500/25",
  };
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${tones[tone]||tones.default} ${className}`}>{children}</span>;
}
