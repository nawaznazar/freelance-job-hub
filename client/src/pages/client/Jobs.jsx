import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Input from "../../components/ui/Input.jsx";
import Select from "../../components/ui/Select.jsx";
import Button from "../../components/ui/Button.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Empty from "../../components/common/Empty.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";
import { Link } from "react-router-dom";

export default function ClientJobs(){
  const toast = useToast();
  const [status,setStatus]=useState("open");
  const [q,setQ]=useState("");
  const [items,setItems]=useState([]);
  const load = async ()=>{
    try{
      const d = await api.get(`/client/jobs?status=${status}&q=${encodeURIComponent(q)}`);
      setItems(d.items||[]);
    }catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[status]);

  return (
    <AppShell role="client">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Client</div>
          <div className="text-2xl font-extrabold">Jobs</div>
        </div>
        <Link to="/client/post-job"><Button>Post job</Button></Link>
      </div>

      <Card className="mt-4">
        <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <CardTitle>All jobs</CardTitle>
          <div className="flex gap-2 w-full md:w-auto">
            <Input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search title…" />
            <Select value={status} onChange={(e)=>setStatus(e.target.value)} className="max-w-[170px]">
              <option value="open">Open</option>
              <option value="in_progress">In progress</option>
              <option value="completed">Completed</option>
            </Select>
            <Button variant="ghost" onClick={load}>Search</Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {items.length===0 ? <Empty title="No jobs found" body="Try another status or post a new job." /> : null}
          {items.map(j=>(
            <Link key={j._id} to={`/client/jobs/${j._id}`} className="block rounded-2xl border border-border p-4 hover:bg-muted transition">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold">{j.title}</div>
                  <div className="text-sm text-muted-fg mt-1 line-clamp-2">{j.description}</div>
                  <div className="text-xs text-muted-fg mt-2">Budget: ${j.budget} • Deadline: {j.deadlineDays} days</div>
                </div>
                <Badge tone={j.status==="open"?"info":j.status==="in_progress"?"warn":"success"}>{j.status.replace("_"," ")}</Badge>
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
