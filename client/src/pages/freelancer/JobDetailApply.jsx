import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import Badge from "../../components/ui/Badge.jsx";
import { api, getUser } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";

export default function JobDetailApply(){
  const { id } = useParams();
  const toast = useToast();
  const user = getUser();
  const [job,setJob]=useState(null);
  const [coverLetter,setCoverLetter]=useState("");
  const [bidAmount,setBidAmount]=useState(0);
  const [etaDays,setEtaDays]=useState(14);

  const load = async ()=>{
    try{
      const d = await api.get(`/jobs/${id}`);
      setJob(d.job);
      setBidAmount(d.job.budget);
      setEtaDays(d.job.deadlineDays);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[id]);

  const apply = async ()=>{
    try{
      await api.post(`/jobs/${id}/proposals`, { coverLetter, bidAmount, etaDays });
      toast.push("Proposal submitted!");
    }catch(e){ toast.push(e.message); }
  };

  if(!job) return <AppShell role="freelancer"><div className="text-muted-fg">Loading…</div></AppShell>;

  return (
    <AppShell role="freelancer">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-muted-fg">Job</div>
          <div className="text-2xl font-extrabold">{job.title}</div>
          <div className="mt-2 flex gap-2 flex-wrap">
            <Badge tone="info">Open</Badge>
            <Badge>${job.budget}</Badge>
            <Badge>{job.deadlineDays} days</Badge>
          </div>
        </div>
        <Link to="/freelancer/browse"><Button variant="ghost">Back</Button></Link>
      </div>

      <div className="mt-4 grid lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle>Details</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-2xl border border-border p-4">
              <div className="text-sm text-muted-fg">Description</div>
              <div className="mt-1 whitespace-pre-wrap">{job.description}</div>
            </div>
            <div className="rounded-2xl border border-border p-4">
              <div className="text-sm text-muted-fg">Skills</div>
              <div className="font-semibold">{(job.skills||[]).join(", ") || "—"}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Submit proposal</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {!user?.isVerified ? (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm">
                You must be verified by admin before applying.
              </div>
            ) : null}
            <div>
              <div className="text-sm font-semibold mb-1">Cover letter</div>
              <textarea className="w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm focus:ring-2 focus:ring-ring min-h-[130px]" value={coverLetter} onChange={(e)=>setCoverLetter(e.target.value)} placeholder="Explain your approach and timeline…" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-sm font-semibold mb-1">Bid ($)</div>
                <Input type="number" value={bidAmount} onChange={(e)=>setBidAmount(e.target.value)} />
              </div>
              <div>
                <div className="text-sm font-semibold mb-1">ETA (days)</div>
                <Input type="number" value={etaDays} onChange={(e)=>setEtaDays(e.target.value)} />
              </div>
            </div>
            <Button onClick={apply} disabled={!user?.isVerified}>Submit proposal</Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
