import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Empty from "../../components/common/Empty.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";
import { Link } from "react-router-dom";

export default function AdminJobs(){
  const toast = useToast();
  const [items,setItems]=useState([]);

  const load = async ()=>{
    try{
      const d = await api.get("/admin/jobs");
      setItems(d.items||[]);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  return (
    <AppShell role="admin">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Admin</div>
          <div className="text-2xl font-extrabold">Jobs</div>
        </div>
        <Button variant="ghost" onClick={load}>Refresh</Button>
      </div>

      <Card className="mt-4">
        <CardHeader><CardTitle>All jobs</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {items.length===0 ? <Empty title="No jobs yet" /> : null}
          {items.map(j=>(
            <Link key={j._id} to={`/admin/jobs/${j._id}`} className="block rounded-2xl border border-border p-4 hover:bg-muted transition">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold">{j.title}</div>
                  <div className="text-sm text-muted-fg mt-1">Client: {j.clientName}</div>
                </div>
                <Badge tone={j.status==="open"?"info":j.status==="in_progress"?"warn":"success"}>{j.status.replace("_"," ")}</Badge>
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
