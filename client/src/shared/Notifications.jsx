import React, { useEffect, useState } from "react";
import AppShell from "../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import Badge from "../components/ui/Badge.jsx";
import { api, getUser } from "../lib/api.js";
import { useToast } from "../components/ui/Toast.jsx";

export default function Notifications(){
  const user = getUser();
  const [items,setItems]=useState([]);
  const [loading,setLoading]=useState(true);
  const toast = useToast();

  const load = async ()=>{
    setLoading(true);
    try{
      const d = await api.get("/notifications");
      setItems(d.items || []);
    }catch(e){ toast.push(e.message); }
    finally{ setLoading(false); }
  };

  useEffect(()=>{ load(); },[]);

  const markRead = async (id)=>{
    try{
      await api.post(`/notifications/${id}/read`, {});
      await load();
    }catch(e){ toast.push(e.message); }
  };

  return (
    <AppShell role={user.role}>
      <Card>
        <CardHeader className="flex items-center justify-between">
          <CardTitle>Notifications</CardTitle>
          <Button variant="ghost" onClick={load}>Refresh</Button>
        </CardHeader>
        <CardContent>
          {loading ? <div className="text-muted-fg">Loading…</div> : null}
          {!loading && items.length===0 ? <div className="text-muted-fg">No notifications yet.</div> : null}
          <div className="space-y-3">
            {items.map(n=>(
              <div key={n._id} className="rounded-2xl border border-border bg-bg p-4 flex items-start justify-between gap-4">
                <div>
                  <div className="font-semibold flex items-center gap-2">
                    {n.title}
                    {!n.read ? <Badge tone="info">New</Badge> : <Badge>Read</Badge>}
                  </div>
                  <div className="text-sm text-muted-fg mt-1">{n.body}</div>
                  <div className="text-xs text-muted-fg mt-2">{new Date(n.createdAt).toLocaleString()}</div>
                </div>
                {!n.read ? <Button variant="soft" onClick={()=>markRead(n._id)}>Mark read</Button> : null}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AppShell>
  );
}
