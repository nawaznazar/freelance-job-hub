import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Modal from "../../components/ui/Modal.jsx";
import Empty from "../../components/common/Empty.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";

export default function FreelancerMilestones(){
  const toast = useToast();
  const [items,setItems]=useState([]);
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState(null);
  const [deliveryNote,setDeliveryNote]=useState("");

  const load = async ()=>{
    try{
      const d = await api.get("/milestones/freelancer");
      setItems(d.items||[]);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  const submit = async ()=>{
    try{
      await api.post(`/milestones/${active._id}/submit`, { deliveryNote });
      toast.push("Submitted");
      setOpen(false);
      setDeliveryNote("");
      await load();
    }catch(e){ toast.push(e.message); }
  };

  return (
    <AppShell role="freelancer">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Freelancer</div>
          <div className="text-2xl font-extrabold">Milestones</div>
        </div>
        <Button variant="ghost" onClick={load}>Refresh</Button>
      </div>

      <Card className="mt-4">
        <CardHeader><CardTitle>Your milestones</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {items.length===0 ? <Empty title="No milestones yet" body="Once hired, client will create milestones for you." /> : null}
          {items.map(m=>(
            <div key={m._id} className="rounded-2xl border border-border p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold">{m.title}</div>
                  <div className="text-sm text-muted-fg mt-1">{m.contractTitle} • Amount ${m.amount} • Due {new Date(m.dueDate).toLocaleDateString()}</div>
                  {m.deliveryNote ? <div className="text-sm mt-2 whitespace-pre-wrap">{m.deliveryNote}</div> : null}
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge tone={m.status==="released"?"success":m.status==="submitted"?"warn":m.status==="funded"?"info":"default"}>{m.status.replace("_"," ")}</Badge>
                  {["funded","changes_requested"].includes(m.status) ? (
                    <Button onClick={()=>{ setActive(m); setOpen(true); }}>Submit delivery</Button>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Modal open={open} title="Submit delivery" onClose={()=>setOpen(false)}>
        <div className="text-sm text-muted-fg">Add a short delivery note and any links.</div>
        <textarea className="mt-3 w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm focus:ring-2 focus:ring-ring min-h-[140px]" value={deliveryNote} onChange={(e)=>setDeliveryNote(e.target.value)} />
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="ghost" onClick={()=>setOpen(false)}>Cancel</Button>
          <Button onClick={submit} disabled={!active}>Submit</Button>
        </div>
      </Modal>
    </AppShell>
  );
}
