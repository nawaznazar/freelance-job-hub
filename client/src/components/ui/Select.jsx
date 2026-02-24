import React from "react";

export default function Select({ className="", children, ...props }){
  return (
    <select className={`w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm focus:ring-2 focus:ring-ring ${className}`} {...props}>
      {children}
    </select>
  );
}
