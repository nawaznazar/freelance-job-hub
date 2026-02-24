import React from "react";

export default function Tabs({ tabs, value, onChange }){
  return (
    <div className="flex gap-2 border-b border-border">
      {tabs.map(t => (
        <button
          key={t.value}
          onClick={()=>onChange(t.value)}
          className={`px-3 py-2 text-sm font-semibold -mb-px border-b-2 transition ${
            value===t.value ? "border-primary text-fg" : "border-transparent text-muted-fg hover:text-fg"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
