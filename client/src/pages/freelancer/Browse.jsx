import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Empty from "../../components/common/Empty.jsx";
import { api, getUser } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";
import { Link } from "react-router-dom";

export default function Browse(){
  const toast = useToast();
  const user = getUser();
  const [q,setQ]=useState("");
  const [items,setItems]=useState([]);

  const load = async ()=>{
    try{
      const d = await api.get(`/jobs?status=open&q=${encodeURIComponent(q)}`);
      setItems(d.items||[]);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  return (
    <AppShell role="freelancer">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Freelancer</div>
          <div className="text-2xl font-extrabold">Browse jobs</div>
        </div>
        <div className="flex gap-2">
          <Input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search jobs…" />
          <Button variant="ghost" onClick={load}>Search</Button>
        </div>
      </div>

      <Card className="mt-4">
        <CardHeader><CardTitle>Open jobs</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {items.length===0 ? <Empty title="No jobs found" body="Try a different search query." /> : null}
          {items.map(j=>(
            <Link key={j._id} to={`/freelancer/browse/${j._id}`} className="block rounded-2xl border border-border p-4 hover:bg-muted transition">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold">{j.title}</div>
                  <div className="text-sm text-muted-fg mt-1 line-clamp-2">{j.description}</div>
                  <div className="text-xs text-muted-fg mt-2">Budget ${j.budget} • {j.deadlineDays} days</div>
                </div>
                <Badge tone="info">Open</Badge>
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>

      {!user?.isVerified ? (
        <div className="mt-4 text-sm text-muted-fg">
          Note: you can browse jobs, but you must be verified to submit proposals.
        </div>
      ) : null}
    </AppShell>
  );
}
