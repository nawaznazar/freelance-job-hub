import React from "react";
import Button from "./Button.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "./Card.jsx";

export default function Modal({ open, title, onClose, children }){
  if(!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onMouseDown={onClose}>
      <div className="w-full max-w-lg" onMouseDown={(e)=>e.stopPropagation()}>
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>{title}</CardTitle>
            <Button variant="ghost" onClick={onClose}>Close</Button>
          </CardHeader>
          <CardContent>{children}</CardContent>
        </Card>
      </div>
    </div>
  );
}
