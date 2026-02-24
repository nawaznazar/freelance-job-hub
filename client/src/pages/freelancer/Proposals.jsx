import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Empty from "../../components/common/Empty.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";
import { Link } from "react-router-dom";

export default function FreelancerProposals(){
  const toast = useToast();
  const [items,setItems]=useState([]);

  const load = async ()=>{
    try{
      const d = await api.get("/freelancer/proposals");
      setItems(d.items||[]);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  return (
    <AppShell role="freelancer">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Freelancer</div>
          <div className="text-2xl font-extrabold">My proposals</div>
        </div>
        <Button variant="ghost" onClick={load}>Refresh</Button>
      </div>

      <Card className="mt-4">
        <CardHeader><CardTitle>All proposals</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {items.length===0 ? <Empty title="No proposals yet" body="Browse jobs and submit your first proposal." /> : null}
          {items.map(p=>(
            <div key={p._id} className="rounded-2xl border border-border p-4 flex items-start justify-between gap-3">
              <div>
                <Link to={`/freelancer/browse/${p.jobId}`} className="font-semibold hover:underline">{p.jobTitle}</Link>
                <div className="text-sm text-muted-fg mt-1">Client: {p.clientName} • Bid ${p.bidAmount} • ETA {p.etaDays} days</div>
                <div className="text-sm mt-2 whitespace-pre-wrap">{p.coverLetter}</div>
              </div>
              <Badge tone={p.status==="hired"?"success":p.status==="submitted"?"info":"default"}>{p.status}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
