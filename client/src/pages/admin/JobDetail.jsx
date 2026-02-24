import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";

export default function AdminJobDetail(){
  const { id } = useParams();
  const toast = useToast();
  const [job,setJob]=useState(null);

  const load = async ()=>{
    try{
      const d = await api.get(`/admin/jobs/${id}`);
      setJob(d.job);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[id]);

  if(!job) return <AppShell role="admin"><div className="text-muted-fg">Loading…</div></AppShell>;

  return (
    <AppShell role="admin">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-muted-fg">Admin</div>
          <div className="text-2xl font-extrabold">{job.title}</div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge tone={job.status==="open"?"info":job.status==="in_progress"?"warn":"success"}>{job.status.replace("_"," ")}</Badge>
            <Badge>${job.budget}</Badge>
          </div>
        </div>
        <Link to="/admin/jobs"><Button variant="ghost">Back</Button></Link>
      </div>

      <Card className="mt-4">
        <CardHeader><CardTitle>Details</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="rounded-2xl border border-border p-4">
            <div className="text-sm text-muted-fg">Client</div>
            <div className="font-semibold">{job.clientName}</div>
          </div>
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
    </AppShell>
  );
}
