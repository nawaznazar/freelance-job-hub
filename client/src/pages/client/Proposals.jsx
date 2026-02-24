import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Empty from "../../components/common/Empty.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";
import { Link, useNavigate } from "react-router-dom";

export default function ClientProposals(){
  const toast = useToast();
  const nav = useNavigate();
  const [items,setItems]=useState([]);

  const load = async ()=>{
    try{
      const d = await api.get("/client/proposals");
      setItems(d.items||[]);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  return (
    <AppShell role="client">
      <div>
        <div className="text-sm text-muted-fg">Client</div>
        <div className="text-2xl font-extrabold">Proposals inbox</div>
      </div>

      <Card className="mt-4">
        <CardHeader className="flex items-center justify-between">
          <CardTitle>All proposals</CardTitle>
          <Button variant="ghost" onClick={load}>Refresh</Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {items.length===0 ? <Empty title="No proposals yet" body="Post a job and freelancers will apply." /> : null}
          {items.map(p=>(
            <div key={p._id} className="rounded-2xl border border-border p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Link to={`/client/jobs/${p.jobId}`} className="font-semibold hover:underline">{p.jobTitle}</Link>
                  <div className="text-sm text-muted-fg mt-1">From <b>{p.freelancerName}</b> • Bid ${p.bidAmount} • ETA {p.etaDays} days</div>
                  <div className="text-sm mt-2 whitespace-pre-wrap">{p.coverLetter}</div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge tone={p.status==="hired"?"success":p.status==="submitted"?"info":"default"}>{p.status}</Badge>
                  <Button variant="soft" onClick={()=>nav(`/client/jobs/${p.jobId}`)}>Open job</Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
