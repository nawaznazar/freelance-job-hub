import React, { createContext, useContext, useState, useCallback } from "react";

const ToastCtx = createContext(null);

export function ToastProvider({ children }){
  const [toasts, setToasts] = useState([]);
  const push = useCallback((msg)=>{
    const id = Math.random().toString(36).slice(2);
    setToasts(t => [...t, { id, msg }]);
    setTimeout(()=> setToasts(t => t.filter(x=>x.id!==id)), 2600);
  },[]);
  return (
    <ToastCtx.Provider value={{ push }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map(t=>(
          <div key={t.id} className="rounded-xl border border-border bg-card px-4 py-3 shadow-soft text-sm">{t.msg}</div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export function useToast(){
  const ctx = useContext(ToastCtx);
  if(!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
