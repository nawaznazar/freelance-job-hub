import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Empty from "../../components/common/Empty.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";

export default function Payouts(){
  const toast = useToast();
  const [items,setItems]=useState([]);
  const [summary,setSummary]=useState({ pending:0, available:0, paid:0 });

  const load = async ()=>{
    try{
      const d = await api.get("/payouts/ledger");
      setItems(d.items||[]);
      setSummary(d.summary||{ pending:0, available:0, paid:0 });
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  return (
    <AppShell role="freelancer">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Freelancer</div>
          <div className="text-2xl font-extrabold">Payouts</div>
        </div>
        <Button variant="ghost" onClick={load}>Refresh</Button>
      </div>

      <div className="mt-4 grid md:grid-cols-3 gap-4">
        {[
          ["Pending", summary.pending],
          ["Available", `$${summary.available}`],
          ["Paid", summary.paid],
        ].map(([t,v])=>(
          <Card key={t}><CardContent className="p-5">
            <div className="text-sm text-muted-fg">{t}</div>
            <div className="mt-1 text-2xl font-extrabold">{v}</div>
          </CardContent></Card>
        ))}
      </div>

      <Card className="mt-4">
        <CardHeader><CardTitle>Ledger</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {items.length===0 ? <Empty title="No earnings yet" body="Complete milestones to see releases here." /> : null}
          {items.filter(x=>x.type==="release").map(tx=>(
            <div key={tx._id} className="rounded-2xl border border-border p-4 flex items-start justify-between">
              <div>
                <div className="font-semibold">Release</div>
                <div className="text-sm text-muted-fg mt-1">{tx.milestoneTitle}</div>
                <div className="text-xs text-muted-fg mt-2">{new Date(tx.createdAt).toLocaleString()}</div>
              </div>
              <div className="text-right">
                <div className="font-extrabold">${tx.amount}</div>
                <Badge tone="success">{tx.status}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
