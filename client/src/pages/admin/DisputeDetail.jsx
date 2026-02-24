import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Select from "../../components/ui/Select.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";

export default function DisputeDetail(){
  const { id } = useParams();
  const toast = useToast();
  const [d,setD]=useState(null);
  const [outcome,setOutcome]=useState("release_to_freelancer");
  const [note,setNote]=useState("");

  const load = async ()=>{
    try{
      const x = await api.get(`/admin/disputes/${id}`);
      setD(x.dispute);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[id]);

  const resolve = async ()=>{
    try{
      await api.post(`/admin/disputes/${id}/resolve`, { outcome, note });
      toast.push("Dispute resolved");
      await load();
    }catch(e){ toast.push(e.message); }
  };

  if(!d) return <AppShell role="admin"><div className="text-muted-fg">Loading…</div></AppShell>;

  return (
    <AppShell role="admin">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-muted-fg">Dispute</div>
          <div className="text-2xl font-extrabold">{d.title}</div>
          <div className="mt-2 flex gap-2">
            <Badge tone={d.status==="open"?"warn":"success"}>{d.status}</Badge>
            <Badge>{d.milestoneTitle}</Badge>
          </div>
        </div>
        <Link to="/admin/disputes"><Button variant="ghost">Back</Button></Link>
      </div>

      <div className="mt-4 grid lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle>Reason</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-fg whitespace-pre-wrap">{d.reason || "—"}</CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Resolve</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {d.status!=="open" ? (
              <div className="rounded-xl border border-border bg-muted p-3 text-sm">
                Resolved at: {d.resolvedAt ? new Date(d.resolvedAt).toLocaleString() : "—"}
              </div>
            ) : null}
            <div>
              <div className="text-sm font-semibold mb-1">Outcome</div>
              <Select value={outcome} onChange={(e)=>setOutcome(e.target.value)} disabled={d.status!=="open"}>
                <option value="release_to_freelancer">Release to freelancer</option>
                <option value="refund_to_client">Refund to client</option>
                <option value="partial_refund">Partial refund (demo)</option>
              </Select>
            </div>
            <div>
              <div className="text-sm font-semibold mb-1">Admin note</div>
              <textarea className="w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm focus:ring-2 focus:ring-ring min-h-[120px]" value={note} onChange={(e)=>setNote(e.target.value)} disabled={d.status!=="open"} />
            </div>
            <Button onClick={resolve} disabled={d.status!=="open"}>Resolve</Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
