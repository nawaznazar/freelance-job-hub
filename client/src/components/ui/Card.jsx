import React from "react";

export function Card({ className="", ...props }){
  return <div className={`rounded-2xl border border-border bg-card text-card-fg shadow-soft ${className}`} {...props} />;
}
export function CardHeader({ className="", ...props }){
  return <div className={`p-5 border-b border-border ${className}`} {...props} />;
}
export function CardTitle({ className="", ...props }){
  return <div className={`text-lg font-semibold ${className}`} {...props} />;
}
export function CardContent({ className="", ...props }){
  return <div className={`p-5 ${className}`} {...props} />;
}
