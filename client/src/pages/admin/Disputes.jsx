import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Empty from "../../components/common/Empty.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";
import { Link } from "react-router-dom";

export default function Disputes(){
  const toast = useToast();
  const [items,setItems]=useState([]);

  const load = async ()=>{
    try{
      const d = await api.get("/admin/disputes");
      setItems(d.items||[]);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  return (
    <AppShell role="admin">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Admin</div>
          <div className="text-2xl font-extrabold">Disputes</div>
        </div>
        <Button variant="ghost" onClick={load}>Refresh</Button>
      </div>

      <Card className="mt-4">
        <CardHeader><CardTitle>All disputes</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {items.length===0 ? <Empty title="No disputes" body="Nice — nothing needs resolving." /> : null}
          {items.map(d=>(
            <Link key={d._id} to={`/admin/disputes/${d._id}`} className="block rounded-2xl border border-border p-4 hover:bg-muted transition">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold">{d.title}</div>
                  <div className="text-sm text-muted-fg mt-1">Milestone: {d.milestoneTitle}</div>
                </div>
                <Badge tone={d.status==="open"?"warn":"success"}>{d.status}</Badge>
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
