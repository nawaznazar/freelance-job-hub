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

export default function ClientMilestones(){
  const toast = useToast();
  const [items,setItems]=useState([]);
  const [contracts,setContracts]=useState([]);
  const [open,setOpen]=useState(false);
  const [contractId,setContractId]=useState("");
  const [title,setTitle]=useState("Milestone 1");
  const [amount,setAmount]=useState(200);
  const [dueDate,setDueDate]=useState(()=> new Date(Date.now()+7*86400000).toISOString().slice(0,10));

  const load = async ()=>{
    try{
      const d = await api.get("/milestones");
      setItems(d.items||[]);
      const c = await api.get("/contracts");
      setContracts(c.items||[]);
      if(!contractId && (c.items||[])[0]) setContractId(c.items[0]._id);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  const create = async ()=>{
    try{
      await api.post(`/contracts/${contractId}/milestones`, { title, amount, dueDate });
      toast.push("Milestone created");
      setOpen(false);
      await load();
    }catch(e){ toast.push(e.message); }
  };

  const fund = async (id)=>{
    try{ await api.post(`/milestones/${id}/fund`, {}); toast.push("Funded"); await load(); }
    catch(e){ toast.push(e.message); }
  };

  const approve = async (id)=>{
    try{ await api.post(`/milestones/${id}/approve`, {}); toast.push("Released"); await load(); }
    catch(e){ toast.push(e.message); }
  };

  const requestChanges = async (id)=>{
    try{ await api.post(`/milestones/${id}/request-changes`, {}); toast.push("Requested changes"); await load(); }
    catch(e){ toast.push(e.message); }
  };

  return (
    <AppShell role="client">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Client</div>
          <div className="text-2xl font-extrabold">Milestones</div>
        </div>
        <Button onClick={()=>setOpen(true)} disabled={contracts.length===0}>Create milestone</Button>
      </div>

      <Card className="mt-4">
        <CardHeader className="flex items-center justify-between">
          <CardTitle>All milestones</CardTitle>
          <Button variant="ghost" onClick={load}>Refresh</Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {items.length===0 ? <Empty title="No milestones yet" body="Hire a freelancer first, then create milestones." /> : null}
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
                  <div className="flex flex-wrap justify-end gap-2">
                    {m.status==="created" ? <Button variant="soft" onClick={()=>fund(m._id)}>Fund</Button> : null}
                    {m.status==="submitted" ? <Button onClick={()=>approve(m._id)}>Approve</Button> : null}
                    {m.status==="submitted" ? <Button variant="ghost" onClick={()=>requestChanges(m._id)}>Request changes</Button> : null}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Modal open={open} title="Create milestone" onClose={()=>setOpen(false)}>
        <div className="grid gap-3">
          <div>
            <div className="text-sm font-semibold mb-1">Contract</div>
            <select className="w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm" value={contractId} onChange={(e)=>setContractId(e.target.value)}>
              {contracts.map(c=>(
                <option key={c._id} value={c._id}>{c.title} — {c.freelancerName}</option>
              ))}
            </select>
          </div>
          <div>
            <div className="text-sm font-semibold mb-1">Title</div>
            <Input value={title} onChange={(e)=>setTitle(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="text-sm font-semibold mb-1">Amount</div>
              <Input type="number" value={amount} onChange={(e)=>setAmount(e.target.value)} />
            </div>
            <div>
              <div className="text-sm font-semibold mb-1">Due date</div>
              <Input type="date" value={dueDate} onChange={(e)=>setDueDate(e.target.value)} />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-2">
            <Button variant="ghost" onClick={()=>setOpen(false)}>Cancel</Button>
            <Button onClick={create}>Create</Button>
          </div>
        </div>
      </Modal>
    </AppShell>
  );
}
