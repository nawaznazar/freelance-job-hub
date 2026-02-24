import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Empty from "../../components/common/Empty.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";
import { Link } from "react-router-dom";

export default function FreelancerContracts(){
  const toast = useToast();
  const [items,setItems]=useState([]);

  const load = async ()=>{
    try{
      const d = await api.get("/contracts");
      setItems(d.items||[]);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  return (
    <AppShell role="freelancer">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Freelancer</div>
          <div className="text-2xl font-extrabold">Contracts</div>
        </div>
        <Link to="/shared/messages"><Button>Messages</Button></Link>
      </div>

      <Card className="mt-4">
        <CardHeader className="flex items-center justify-between">
          <CardTitle>My contracts</CardTitle>
          <Button variant="ghost" onClick={load}>Refresh</Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {items.length===0 ? <Empty title="No contracts yet" body="Get hired to create your first contract." /> : null}
          {items.map(c=>(
            <div key={c._id} className="rounded-2xl border border-border p-4 flex items-start justify-between gap-3">
              <div>
                <div className="font-semibold">{c.title}</div>
                <div className="text-sm text-muted-fg mt-1">Client: {c.clientName} • Price ${c.price} • ETA {c.etaDays} days</div>
              </div>
              <Badge tone={c.status==="active"?"info":"success"}>{c.status}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
