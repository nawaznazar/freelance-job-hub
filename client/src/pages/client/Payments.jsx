import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Empty from "../../components/common/Empty.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";

export default function ClientPayments(){
  const toast = useToast();
  const [items,setItems]=useState([]);

  const load = async ()=>{
    try{
      const d = await api.get("/payments/ledger");
      setItems(d.items || []);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  return (
    <AppShell role="client">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Client</div>
          <div className="text-2xl font-extrabold">Payments</div>
        </div>
        <Button variant="ghost" onClick={load}>Refresh</Button>
      </div>

      <Card className="mt-4">
        <CardHeader><CardTitle>Ledger (mock escrow)</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {items.length===0 ? <Empty title="No transactions yet" body="Fund a milestone to create a transaction." /> : null}
          {items.map(tx=>(
            <div key={tx._id} className="rounded-2xl border border-border p-4 flex items-start justify-between gap-3">
              <div>
                <div className="font-semibold">{tx.type}</div>
                <div className="text-sm text-muted-fg mt-1">Milestone: {tx.milestoneTitle}</div>
                <div className="text-xs text-muted-fg mt-2">{new Date(tx.createdAt).toLocaleString()}</div>
              </div>
              <div className="text-right">
                <div className="font-extrabold">${tx.amount}</div>
                <Badge tone={tx.type==="release"?"success":tx.type==="refund"?"warn":"info"}>{tx.status}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
