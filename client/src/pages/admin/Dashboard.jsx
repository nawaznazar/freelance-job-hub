import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";
import { Link } from "react-router-dom";

export default function AdminDashboard(){
  const toast = useToast();
  const [stats,setStats]=useState({ users:0, openJobs:0, disputes:0, txCount:0 });

  const load = async ()=>{
    try{ setStats(await api.get("/admin/reports")); }
    catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  return (
    <AppShell role="admin">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Admin</div>
          <div className="text-2xl font-extrabold">Dashboard</div>
        </div>
        <Button variant="ghost" onClick={load}>Refresh</Button>
      </div>

      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          ["Users", stats.users],
          ["Open jobs", stats.openJobs],
          ["Open disputes", stats.disputes],
          ["Transactions", stats.txCount],
        ].map(([t,v])=>(
          <Card key={t}><CardContent className="p-5">
            <div className="text-sm text-muted-fg">{t}</div>
            <div className="mt-1 text-2xl font-extrabold">{v}</div>
          </CardContent></Card>
        ))}
      </div>

      <div className="mt-6 grid lg:grid-cols-3 gap-4">
        {[
          ["Verify freelancers","Approve accounts to unlock applying.","/admin/verify"],
          ["Review jobs","Monitor job statuses and details.","/admin/jobs"],
          ["Handle disputes","Resolve milestone disputes quickly.","/admin/disputes"],
        ].map(([t,d,href])=>(
          <Link to={href} key={t} className="block rounded-2xl border border-border bg-card p-5 hover:bg-muted transition shadow-soft">
            <div className="font-semibold">{t}</div>
            <div className="text-sm text-muted-fg mt-1">{d}</div>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
