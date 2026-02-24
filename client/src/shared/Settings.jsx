import React, { useEffect, useState } from "react";
import AppShell from "../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card.jsx";
import Input from "../components/ui/Input.jsx";
import Button from "../components/ui/Button.jsx";
import { api, getUser, setSession, getToken } from "../lib/api.js";
import { useToast } from "../components/ui/Toast.jsx";

export default function SharedSettings(){
  const user = getUser();
  const toast = useToast();
  const [name,setName]=useState(user?.name||"");
  const [bio,setBio]=useState("");
  const [skills,setSkills]=useState("");
  const [hourlyRate,setHourlyRate]=useState(30);

  useEffect(()=>{
    (async ()=>{
      try{
        const d = await api.get("/profile");
        if(d.profile){
          setBio(d.profile.bio||"");
          setSkills((d.profile.skills||[]).join(", "));
          setHourlyRate(d.profile.hourlyRate||30);
        }
      }catch{}
    })();
  },[]);

  const save = async ()=>{
    try{
      const d = await api.post("/profile", { name, bio, skills: skills.split(",").map(s=>s.trim()).filter(Boolean), hourlyRate });
      // update local user name
      setSession(getToken(), { ...user, name });
      toast.push("Saved settings");
    }catch(e){ toast.push(e.message); }
  };

  return (
    <AppShell role={user.role}>
      <Card>
        <CardHeader><CardTitle>Settings</CardTitle></CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="text-sm font-semibold mb-1">Display name</div>
              <Input value={name} onChange={(e)=>setName(e.target.value)} />
              <div className="text-xs text-muted-fg mt-2">This name appears in messages and proposals.</div>
            </div>
            <div>
              <div className="text-sm font-semibold mb-1">Hourly rate (optional)</div>
              <Input type="number" value={hourlyRate} onChange={(e)=>setHourlyRate(e.target.value)} />
              <div className="text-xs text-muted-fg mt-2">Used on your freelancer profile.</div>
            </div>
            <div className="md:col-span-2">
              <div className="text-sm font-semibold mb-1">Skills (comma separated)</div>
              <Input value={skills} onChange={(e)=>setSkills(e.target.value)} placeholder="React, Node, UI" />
            </div>
            <div className="md:col-span-2">
              <div className="text-sm font-semibold mb-1">Bio</div>
              <textarea className="w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm focus:ring-2 focus:ring-ring min-h-[120px]" value={bio} onChange={(e)=>setBio(e.target.value)} />
            </div>
          </div>
          <div className="mt-4">
            <Button onClick={save}>Save changes</Button>
          </div>
        </CardContent>
      </Card>
    </AppShell>
  );
}
