import React, { useEffect, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";

export default function Reports(){
  const toast = useToast();
  const [stats,setStats]=useState({ users:0, openJobs:0, disputes:0, txCount:0 });

  const load = async ()=>{
    try{ setStats(await api.get("/admin/reports")); }
    catch(e){ toast.push(e.message); }
  };
  useEffect(()=>{ load(); },[]);

  return (
    <AppShell role="admin">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-fg">Admin</div>
          <div className="text-2xl font-extrabold">Reports</div>
        </div>
        <Button variant="ghost" onClick={load}>Refresh</Button>
      </div>

      <Card className="mt-4">
        <CardHeader><CardTitle>System metrics</CardTitle></CardHeader>
        <CardContent className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(stats).map(([k,v])=>(
            <div key={k} className="rounded-2xl border border-border p-4">
              <div className="text-sm text-muted-fg">{k}</div>
              <div className="text-2xl font-extrabold mt-1">{v}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
