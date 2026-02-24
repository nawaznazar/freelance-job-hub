import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Tabs from "../../components/ui/Tabs.jsx";
import Input from "../../components/ui/Input.jsx";
import Modal from "../../components/ui/Modal.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";
import Empty from "../../components/common/Empty.jsx";

export default function ClientJobDetail(){
  const { id } = useParams();
  const toast = useToast();
  const [job,setJob]=useState(null);
  const [tab,setTab]=useState("overview");
  const [proposals,setProposals]=useState([]);
  const [contract,setContract]=useState(null);
  const [milestones,setMilestones]=useState([]);
  const [activity,setActivity]=useState([]);
  const [hireOpen,setHireOpen]=useState(false);
  const [selectedProposal,setSelectedProposal]=useState(null);

  const tabs = useMemo(()=>[
    { value:"overview", label:"Overview" },
    { value:"proposals", label:"Proposals" },
    { value:"contract", label:"Contract" },
    { value:"milestones", label:"Milestones" },
    { value:"activity", label:"Activity" },
  ],[]);

  const load = async ()=>{
    try{
      const j = await api.get(`/jobs/${id}`);
      setJob(j.job);
      if(j.job.status!=="open"){
        const c = await api.get(`/contracts/by-job/${id}`);
        setContract(c.contract);
      }else{
        setContract(null);
      }
      const p = await api.get(`/jobs/${id}/proposals`);
      setProposals(p.items||[]);
      const ms = await api.get(`/milestones/by-job/${id}`);
      setMilestones(ms.items||[]);
      const a = await api.get(`/activity/by-job/${id}`);
      setActivity(a.items||[]);
    }catch(e){ toast.push(e.message); }
  };

  useEffect(()=>{ load(); },[id]);

  const hire = async ()=>{
    try{
      await api.post(`/jobs/${id}/hire`, { proposalId: selectedProposal?._id });
      setHireOpen(false);
      toast.push("Hired! Thread created in Messages.");
      await load();
    }catch(e){ toast.push(e.message); }
  };

  const fund = async (msId)=>{
    try{ await api.post(`/milestones/${msId}/fund`, {}); toast.push("Milestone funded"); await load(); }
    catch(e){ toast.push(e.message); }
  };

  const approve = async (msId)=>{
    try{ await api.post(`/milestones/${msId}/approve`, {}); toast.push("Approved & released"); await load(); }
    catch(e){ toast.push(e.message); }
  };

  const requestChanges = async (msId)=>{
    try{ await api.post(`/milestones/${msId}/request-changes`, {}); toast.push("Changes requested"); await load(); }
    catch(e){ toast.push(e.message); }
  };

  const openDispute = async (msId)=>{
    const reason = prompt("Reason for dispute?");
    if(!reason) return;
    try{ await api.post("/disputes", { milestoneId: msId, reason }); toast.push("Dispute opened"); await load(); }
    catch(e){ toast.push(e.message); }
  };

  if(!job){
    return <AppShell role="client"><div className="text-muted-fg">Loading…</div></AppShell>;
  }

  return (
    <AppShell role="client">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-muted-fg">Job</div>
          <div className="text-2xl font-extrabold">{job.title}</div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge tone={job.status==="open"?"info":job.status==="in_progress"?"warn":"success"}>{job.status.replace("_"," ")}</Badge>
            <Badge>${job.budget}</Badge>
            <Badge>{job.deadlineDays} days</Badge>
          </div>
        </div>
        <div className="flex gap-2">
          <Link to="/client/jobs"><Button variant="ghost">Back</Button></Link>
          {job.status==="open" ? <Button onClick={()=>{ setHireOpen(true); setTab("proposals"); }}>Hire</Button> : <Link to="/shared/messages"><Button>Open Messages</Button></Link>}
        </div>
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Job workspace</CardTitle>
          <div className="mt-3"><Tabs tabs={tabs} value={tab} onChange={setTab} /></div>
        </CardHeader>

        <CardContent>
          {tab==="overview" ? (
            <div className="space-y-3">
              <div className="rounded-2xl border border-border p-4">
                <div className="text-sm text-muted-fg">Description</div>
                <div className="mt-1 whitespace-pre-wrap">{job.description}</div>
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                <div className="rounded-2xl border border-border p-4">
                  <div className="text-sm text-muted-fg">Category</div>
                  <div className="font-semibold">{job.category}</div>
                </div>
                <div className="rounded-2xl border border-border p-4">
                  <div className="text-sm text-muted-fg">Skills</div>
                  <div className="font-semibold">{(job.skills||[]).join(", ") || "—"}</div>
                </div>
                <div className="rounded-2xl border border-border p-4">
                  <div className="text-sm text-muted-fg">Created</div>
                  <div className="font-semibold">{new Date(job.createdAt).toLocaleString()}</div>
                </div>
              </div>
            </div>
          ) : null}

          {tab==="proposals" ? (
            <div className="space-y-3">
              {proposals.length===0 ? <Empty title="No proposals yet" body="Wait for freelancers to apply (or seed data)." /> : null}
              {proposals.map(p=>(
                <div key={p._id} className="rounded-2xl border border-border p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold">{p.freelancer?.name || "Freelancer"}</div>
                      <div className="text-sm text-muted-fg mt-1 whitespace-pre-wrap">{p.coverLetter}</div>
                      <div className="text-xs text-muted-fg mt-2">Bid: ${p.bidAmount} • ETA: {p.etaDays} days</div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge tone={p.status==="hired"?"success":p.status==="submitted"?"info":"default"}>{p.status}</Badge>
                      {job.status==="open" ? <Button onClick={()=>{ setSelectedProposal(p); setHireOpen(true); }}>Hire</Button> : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {tab==="contract" ? (
            contract ? (
              <div className="grid md:grid-cols-3 gap-3">
                <div className="rounded-2xl border border-border p-4">
                  <div className="text-sm text-muted-fg">Freelancer</div>
                  <div className="font-semibold">{contract.freelancerName || "Freelancer"}</div>
                </div>
                <div className="rounded-2xl border border-border p-4">
                  <div className="text-sm text-muted-fg">Price</div>
                  <div className="font-semibold">${contract.price}</div>
                </div>
                <div className="rounded-2xl border border-border p-4">
                  <div className="text-sm text-muted-fg">Status</div>
                  <div className="font-semibold">{contract.status}</div>
                </div>
              </div>
            ) : <Empty title="No contract yet" body="Hire a proposal to create a contract." />
          ) : null}

          {tab==="milestones" ? (
            <div className="space-y-3">
              {milestones.length===0 ? <Empty title="No milestones yet" body="Create milestones from Client Milestones page after hiring." /> : null}
              {milestones.map(m=>(
                <div key={m._id} className="rounded-2xl border border-border p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold">{m.title}</div>
                      <div className="text-sm text-muted-fg mt-1">Amount: ${m.amount} • Due: {new Date(m.dueDate).toLocaleDateString()}</div>
                      {m.deliveryNote ? <div className="text-sm mt-2 whitespace-pre-wrap">{m.deliveryNote}</div> : null}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge tone={m.status==="released"?"success":m.status==="submitted"?"warn":m.status==="funded"?"info":"default"}>{m.status.replace("_"," ")}</Badge>
                      <div className="flex flex-wrap justify-end gap-2">
                        {m.status==="created" ? <Button variant="soft" onClick={()=>fund(m._id)}>Fund</Button> : null}
                        {m.status==="submitted" ? <Button onClick={()=>approve(m._id)}>Approve</Button> : null}
                        {m.status==="submitted" ? <Button variant="ghost" onClick={()=>requestChanges(m._id)}>Request changes</Button> : null}
                        {["funded","submitted","changes_requested"].includes(m.status) ? <Button variant="ghost" onClick={()=>openDispute(m._id)}>Open dispute</Button> : null}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {tab==="activity" ? (
            <div className="space-y-3">
              {activity.length===0 ? <Empty title="No activity yet" body="Actions on this job will appear here." /> : null}
              {activity.map(a=>(
                <div key={a._id} className="rounded-2xl border border-border p-4">
                  <div className="font-semibold">{a.title}</div>
                  <div className="text-sm text-muted-fg mt-1">{a.body}</div>
                  <div className="text-xs text-muted-fg mt-2">{new Date(a.createdAt).toLocaleString()}</div>
                </div>
              ))}
            </div>
          ) : null}
        </CardContent>
      </Card>

      <Modal open={hireOpen} title="Hire freelancer" onClose={()=>setHireOpen(false)}>
        <div className="text-sm text-muted-fg">Select a proposal to hire. This will create a contract + message thread.</div>
        <div className="mt-3 space-y-2 max-h-[280px] overflow-auto pr-1">
          {proposals.map(p=>(
            <button
              key={p._id}
              onClick={()=>setSelectedProposal(p)}
              className={`w-full text-left rounded-2xl border border-border p-3 transition ${
                selectedProposal?._id===p._id ? "bg-muted" : "hover:bg-muted"
              }`}
            >
              <div className="font-semibold">{p.freelancer?.name || "Freelancer"}</div>
              <div className="text-xs text-muted-fg">Bid: ${p.bidAmount} • ETA: {p.etaDays} days</div>
            </button>
          ))}
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="ghost" onClick={()=>setHireOpen(false)}>Cancel</Button>
          <Button onClick={hire} disabled={!selectedProposal}>Hire</Button>
        </div>
      </Modal>
    </AppShell>
  );
}
