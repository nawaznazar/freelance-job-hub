import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import Empty from "../../components/common/Empty.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";

export default function Verify(){
  const toast = useToast();
  const [items,setItems]=useState([]);

  const load = async ()=>{
    try{
      const d = await api.get("/admin/verify-queue");
      setItems(d.items||[]);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  const approve = async (id)=>{
    try{
      await api.post(`/admin/verify/${id}`, {});
      toast.push("Verified");
      await load();
    }catch(e){ toast.push(e.message); }
  };

  return (
    <AppShell role="admin">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Admin</div>
          <div className="text-2xl font-extrabold">Verify freelancers</div>
        </div>
        <Button variant="ghost" onClick={load}>Refresh</Button>
      </div>

      <Card className="mt-4">
        <CardHeader><CardTitle>Pending verification</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {items.length===0 ? <Empty title="No pending accounts" body="All freelancers are verified." /> : null}
          {items.map(u=>(
            <div key={u._id} className="rounded-2xl border border-border p-4 flex items-center justify-between">
              <div>
                <div className="font-semibold">{u.name}</div>
                <div className="text-sm text-muted-fg">{u.email}</div>
              </div>
              <Button onClick={()=>approve(u._id)}>Approve</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
