import React, { useMemo, useState } from "react";
import AppShell from "../../components/layout/AppShell.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import Input from "../../components/ui/Input.jsx";
import Select from "../../components/ui/Select.jsx";
import Button from "../../components/ui/Button.jsx";
import Tabs from "../../components/ui/Tabs.jsx";
import { api } from "../../lib/api.js";
import { useToast } from "../../components/ui/Toast.jsx";
import { useNavigate } from "react-router-dom";

export default function PostJob(){
  const toast = useToast();
  const nav = useNavigate();
  const [step,setStep]=useState("details");
  const [title,setTitle]=useState("");
  const [description,setDescription]=useState("");
  const [category,setCategory]=useState("General");
  const [skills,setSkills]=useState("");
  const [budget,setBudget]=useState(500);
  const [deadlineDays,setDeadlineDays]=useState(14);
  const steps = useMemo(()=>[
    { value:"details", label:"1. Details" },
    { value:"skills", label:"2. Skills" },
    { value:"budget", label:"3. Budget" },
    { value:"review", label:"4. Publish" },
  ],[]);

  const next = ()=> {
    const idx = steps.findIndex(s=>s.value===step);
    setStep(steps[Math.min(idx+1, steps.length-1)].value);
  };
  const back = ()=> {
    const idx = steps.findIndex(s=>s.value===step);
    setStep(steps[Math.max(idx-1, 0)].value);
  };

  const publish = async ()=>{
    try{
      const payload = {
        title, description, category,
        skills: skills.split(",").map(s=>s.trim()).filter(Boolean),
        budget: Number(budget),
        deadlineDays: Number(deadlineDays),
      };
      const d = await api.post("/jobs", payload);
      toast.push("Job published!");
      nav(`/client/jobs/${d.job._id}`);
    }catch(e){ toast.push(e.message); }
  };

  return (
    <AppShell role="client">
      <div>
        <div className="text-sm text-muted-fg">Client</div>
        <div className="text-2xl font-extrabold">Post a job</div>
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Wizard</CardTitle>
          <div className="mt-3"><Tabs tabs={steps} value={step} onChange={setStep} /></div>
        </CardHeader>
        <CardContent>
          {step==="details" ? (
            <div className="grid gap-4">
              <div>
                <div className="text-sm font-semibold mb-1">Title</div>
                <Input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="e.g., Build a responsive landing page" />
              </div>
              <div>
                <div className="text-sm font-semibold mb-1">Description</div>
                <textarea className="w-full rounded-xl border border-border bg-bg px-3 py-2 text-sm focus:ring-2 focus:ring-ring min-h-[140px]" value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Explain deliverables, timeline, and expectations…" />
              </div>
            </div>
          ) : null}

          {step==="skills" ? (
            <div className="grid gap-4">
              <div>
                <div className="text-sm font-semibold mb-1">Category</div>
                <Select value={category} onChange={(e)=>setCategory(e.target.value)}>
                  <option>General</option>
                  <option>Design</option>
                  <option>Development</option>
                  <option>Marketing</option>
                  <option>Writing</option>
                </Select>
              </div>
              <div>
                <div className="text-sm font-semibold mb-1">Skills (comma separated)</div>
                <Input value={skills} onChange={(e)=>setSkills(e.target.value)} placeholder="React, Tailwind, UI" />
              </div>
            </div>
          ) : null}

          {step==="budget" ? (
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <div className="text-sm font-semibold mb-1">Budget (fixed)</div>
                <Input type="number" value={budget} onChange={(e)=>setBudget(e.target.value)} />
              </div>
              <div>
                <div className="text-sm font-semibold mb-1">Deadline (days)</div>
                <Input type="number" value={deadlineDays} onChange={(e)=>setDeadlineDays(e.target.value)} />
              </div>
              <div className="md:col-span-2 text-sm text-muted-fg">
                Tip: Start with a realistic budget — you can negotiate after proposals arrive.
              </div>
            </div>
          ) : null}

          {step==="review" ? (
            <div className="space-y-3">
              <div className="rounded-2xl border border-border p-4">
                <div className="text-sm text-muted-fg">Title</div>
                <div className="font-semibold">{title || "—"}</div>
                <div className="mt-3 text-sm text-muted-fg">Description</div>
                <div className="text-sm whitespace-pre-wrap">{description || "—"}</div>
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                <div className="rounded-2xl border border-border p-4">
                  <div className="text-sm text-muted-fg">Category</div>
                  <div className="font-semibold">{category}</div>
                </div>
                <div className="rounded-2xl border border-border p-4">
                  <div className="text-sm text-muted-fg">Budget</div>
                  <div className="font-semibold">${budget}</div>
                </div>
                <div className="rounded-2xl border border-border p-4">
                  <div className="text-sm text-muted-fg">Deadline</div>
                  <div className="font-semibold">{deadlineDays} days</div>
                </div>
              </div>
            </div>
          ) : null}

          <div className="mt-6 flex items-center justify-between">
            <Button variant="ghost" onClick={back} disabled={step==="details"}>Back</Button>
            {step!=="review" ? <Button onClick={next}>Next</Button> : <Button onClick={publish}>Publish</Button>}
          </div>
        </CardContent>
      </Card>
    </AppShell>
  );
}
