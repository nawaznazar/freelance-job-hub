import React, { useEffect, useMemo, useRef, useState } from "react";
import AppShell from "../components/layout/AppShell.jsx";
import { Card } from "../components/ui/Card.jsx";
import Input from "../components/ui/Input.jsx";
import Button from "../components/ui/Button.jsx";
import Badge from "../components/ui/Badge.jsx";
import { api, getUser } from "../lib/api.js";
import { useToast } from "../components/ui/Toast.jsx";

export default function Messages(){
  const user = getUser();
  const toast = useToast();
  const [threads,setThreads]=useState([]);
  const [active,setActive]=useState(null);
  const [messages,setMessages]=useState([]);
  const [text,setText]=useState("");
  const bottomRef = useRef(null);

  const loadThreads = async ()=>{
    try{
      const d = await api.get("/messages/threads");
      setThreads(d.items || []);
      if(!active && (d.items||[])[0]) setActive(d.items[0]);
    }catch(e){ toast.push(e.message); }
  };

  const loadMessages = async (threadId)=>{
    try{
      const d = await api.get(`/messages/threads/${threadId}`);
      setMessages(d.items || []);
      setTimeout(()=>bottomRef.current?.scrollIntoView({ behavior:"smooth" }), 30);
    }catch(e){ toast.push(e.message); }
  };

  useEffect(()=>{ loadThreads(); },[]);
  useEffect(()=>{
    if(active?._id) loadMessages(active._id);
  },[active?._id]);

  // polling refresh (standard polling)
  useEffect(()=>{
    if(!active?._id) return;
    const id = setInterval(()=> loadMessages(active._id), 5000);
    return ()=> clearInterval(id);
  },[active?._id]);

  const send = async ()=>{
    const trimmed = text.trim();
    if(!trimmed || !active?._id) return;
    setText("");
    try{
      await api.post(`/messages/threads/${active._id}`, { text: trimmed });
      await loadThreads();
      await loadMessages(active._id);
    }catch(e){ toast.push(e.message); }
  };

  return (
    <AppShell role={user.role}>
      <div className="grid lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-4 p-4">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Threads</div>
            <Button variant="ghost" onClick={loadThreads}>Refresh</Button>
          </div>
          <div className="mt-3 space-y-2">
            {threads.length===0 ? <div className="text-sm text-muted-fg">No messages yet. Hire someone to start a thread.</div> : null}
            {threads.map(t=>(
              <button
                key={t._id}
                onClick={()=>setActive(t)}
                className={`w-full text-left rounded-2xl border border-border p-3 transition ${active?._id===t._id ? "bg-muted" : "hover:bg-muted"}`}
              >
                <div className="font-semibold">{t.jobTitle || t.title}</div>
                <div className="text-xs text-muted-fg mt-1 line-clamp-2">{t.lastMessage || "No messages yet"}</div>
              </button>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-5 p-4 flex flex-col min-h-[520px]">
          <div className="font-semibold flex items-center justify-between">
            <div>Conversation</div>
            <Badge tone="info">Polling</Badge>
          </div>
          <div className="mt-3 flex-1 overflow-auto space-y-2 pr-1">
            {messages.map(m=>(
              <div key={m._id} className={`max-w-[85%] rounded-2xl border border-border p-3 ${m.senderName===user.name ? "ml-auto bg-primary/10" : "bg-bg"}`}>
                <div className="text-xs text-muted-fg">{m.senderName} • {new Date(m.createdAt).toLocaleString()}</div>
                <div className="text-sm mt-1 whitespace-pre-wrap">{m.text}</div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="mt-3 flex gap-2">
            <Input value={text} onChange={(e)=>setText(e.target.value)} placeholder="Write a message..." onKeyDown={(e)=>{ if(e.key==="Enter") send(); }} />
            <Button onClick={send}>Send</Button>
          </div>
        </Card>

        <Card className="lg:col-span-3 p-4">
          <div className="font-semibold">Details</div>
          <div className="mt-2 text-sm text-muted-fg">
            This is a shared inbox page for Client/Freelancer/Admin. Threads appear after a client hires a freelancer.
          </div>
          {active ? (
            <div className="mt-4 rounded-2xl border border-border p-3">
              <div className="text-xs text-muted-fg">Job</div>
              <div className="font-semibold">{active.jobTitle || active.title}</div>
              <div className="text-xs text-muted-fg mt-2">Context</div>
              <div className="text-sm">{active.context || "—"}</div>
            </div>
          ) : null}
        </Card>
      </div>
    </AppShell>
  );
}
