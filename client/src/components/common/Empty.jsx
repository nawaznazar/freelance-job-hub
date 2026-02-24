import React from "react";
export default function Empty({ title="Nothing here", body="Try adjusting your filters or create something new." }){
  return (
    <div className="rounded-2xl border border-border bg-muted p-6 text-center">
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-muted-fg mt-1">{body}</div>
    </div>
  );
}
