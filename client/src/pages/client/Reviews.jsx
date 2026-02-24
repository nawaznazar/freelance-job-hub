import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Modal from "../../components/ui/Modal.jsx";
import Empty from "../../components/common/Empty.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";

export default function ClientReviews(){
  const toast = useToast();
  const [contracts,setContracts]=useState([]);
  const [open,setOpen]=useState(false);
  const [contractId,setContractId]=useState("");
  const [rating,setRating]=useState(5);
  const [text,setText]=useState("");

  const load = async ()=>{
    try{
      const d = await api.get("/client/completed-contracts");
      setContracts(d.items||[]);
      const first = (d.items||[]).find(x=>!x.reviewed);
      if(first) setContractId(first._id);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  const submit = async ()=>{
    try{
      await api.post("/reviews", { contractId, rating, text });
      toast.push("Review submitted");
      setOpen(false);
      setText("");
      await load();
    }catch(e){ toast.push(e.message); }
  };

  const pending = contracts.filter(c=>!c.reviewed);

  return (
    <AppShell role="client">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Client</div>
          <div className="text-2xl font-extrabold">Reviews</div>
        </div>
        <Button onClick={()=>setOpen(true)} disabled={pending.length===0}>Leave review</Button>
      </div>

      <Card className="mt-4">
        <CardHeader><CardTitle>Completed contracts</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {contracts.length===0 ? <Empty title="No completed contracts yet" body="Complete a contract to leave a review." /> : null}
          {contracts.map(c=>(
            <div key={c._id} className="rounded-2xl border border-border p-4 flex items-start justify-between gap-3">
              <div>
                <div className="font-semibold">{c.title}</div>
                <div className="text-sm text-muted-fg mt-1">Freelancer: {c.freelancerName}</div>
              </div>
              <Badge tone={c.reviewed?"success":"warn"}>{c.reviewed?"Reviewed":"Pending"}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Modal open={open} title="Leave a review" onClose={()=>setOpen(false)}>
        <div className="grid gap-3">
          <div>
            <div className="text-sm font-semibold mb-1">Contract</div>
            <select className="w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm" value={contractId} onChange={(e)=>setContractId(e.target.value)}>
              {pending.map(c=>(
                <option key={c._id} value={c._id}>{c.title} — {c.freelancerName}</option>
              ))}
            </select>
          </div>
          <div>
            <div className="text-sm font-semibold mb-1">Rating (1–5)</div>
            <Input type="number" min="1" max="5" value={rating} onChange={(e)=>setRating(e.target.value)} />
          </div>
          <div>
            <div className="text-sm font-semibold mb-1">Feedback</div>
            <textarea className="w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm focus:ring-2 focus:ring-ring min-h-[110px]" value={text} onChange={(e)=>setText(e.target.value)} />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={()=>setOpen(false)}>Cancel</Button>
            <Button onClick={submit} disabled={!contractId}>Submit</Button>
          </div>
        </div>
      </Modal>
    </AppShell>
  );
}
