import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";
import { Link } from "react-router-dom";

export default function ClientDashboard(){
  const toast = useToast();
  const [data,setData]=useState({ activeJobs:0, spend:0, awaiting:0, alerts:0 });

  const load = async ()=>{
    try{ setData(await api.get("/client/summary")); }
    catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  const items = [
    ["Active jobs", data.activeJobs],
    ["Spend to date", `$${data.spend}`],
    ["Milestones awaiting action", data.awaiting],
    ["Alerts", data.alerts],
  ];

  return (
    <AppShell role="client">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Client</div>
          <div className="text-2xl font-extrabold">Dashboard</div>
        </div>
        <Link to="/client/post-job"><Button>Post a job</Button></Link>
      </div>

      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map(([t,v])=>(
          <Card key={t}>
            <CardContent className="p-5">
              <div className="text-sm text-muted-fg">{t}</div>
              <div className="mt-1 text-2xl font-extrabold">{v}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Quick actions</CardTitle>
            <Button variant="ghost" onClick={load}>Refresh</Button>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link to="/client/jobs" className="block rounded-2xl border border-border p-4 hover:bg-muted transition">
              <div className="font-semibold">Manage jobs</div>
              <div className="text-sm text-muted-fg">Filter by status, open job detail and proposals.</div>
            </Link>
            <Link to="/client/proposals" className="block rounded-2xl border border-border p-4 hover:bg-muted transition">
              <div className="font-semibold">Review proposals</div>
              <div className="text-sm text-muted-fg">Shortlist, message and hire.</div>
            </Link>
            <Link to="/client/milestones" className="block rounded-2xl border border-border p-4 hover:bg-muted transition">
              <div className="font-semibold">Approve milestones</div>
              <div className="text-sm text-muted-fg">Fund, request changes, approve and release.</div>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>How the demo payments work</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-fg space-y-2">
            <div>✅ This build uses <b>Mock Escrow (Demo Mode)</b> for speed.</div>
            <div>Funded milestones create a transaction. Approval releases funds to freelancer in the ledger.</div>
            <div>Stripe can be integrated later without changing the UI.</div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
