import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import { api, getUser } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";
import { Link } from "react-router-dom";

export default function FreelancerDashboard(){
  const toast = useToast();
  const user = getUser();
  const [data,setData]=useState({ active:0, proposals:0, upcoming:0, available:0 });

  const load = async ()=>{
    try{ setData(await api.get("/freelancer/summary")); }
    catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  return (
    <AppShell role="freelancer">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Freelancer</div>
          <div className="text-2xl font-extrabold">Dashboard</div>
          {!user?.isVerified ? (
            <div className="mt-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm">
              Your account is <b>not verified</b>. Ask admin to verify you before applying.
            </div>
          ) : null}
        </div>
        <Link to="/freelancer/browse"><Button>Browse jobs</Button></Link>
      </div>

      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          ["Active contracts", data.active],
          ["Open proposals", data.proposals],
          ["Upcoming milestones", data.upcoming],
          ["Available earnings", `$${data.available}`],
        ].map(([t,v])=>(
          <Card key={t}><CardContent className="p-5">
            <div className="text-sm text-muted-fg">{t}</div>
            <div className="mt-1 text-2xl font-extrabold">{v}</div>
          </CardContent></Card>
        ))}
      </div>

      <div className="mt-6 grid lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle>Tips</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-fg space-y-2">
            <div>1) Keep proposals short and specific.</div>
            <div>2) Deliver milestones with clear notes and proof.</div>
            <div>3) Use Messages to align on expectations.</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Quick links</CardTitle>
            <Button variant="ghost" onClick={load}>Refresh</Button>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link to="/freelancer/proposals" className="block rounded-2xl border border-border p-4 hover:bg-muted transition">
              <div className="font-semibold">My proposals</div>
              <div className="text-sm text-muted-fg">Track submitted and hired proposals.</div>
            </Link>
            <Link to="/freelancer/milestones" className="block rounded-2xl border border-border p-4 hover:bg-muted transition">
              <div className="font-semibold">Milestones</div>
              <div className="text-sm text-muted-fg">Submit deliverables and respond to change requests.</div>
            </Link>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
