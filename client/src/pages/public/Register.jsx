import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/ui/Input.jsx";
import Select from "../../components/ui/Select.jsx";
import Button from "../../components/ui/Button.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import { api, setSession } from "../../lib/api.js";
import { roleHome } from "../../lib/roles.js";

export default function Register(){
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [role,setRole]=useState("client");
  const [err,setErr]=useState("");
  const [loading,setLoading]=useState(false);
  const nav = useNavigate();

  const submit = async (e)=>{
    e.preventDefault();
    setErr("");
    setLoading(true);
    try{
      const data = await api.publicPost("/auth/register", { name, email, password, role });
      setSession(data.token, data.user);
      nav(roleHome(data.user.role));
    }catch(ex){ setErr(ex.message); }
    finally{ setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create account</CardTitle>
          <div className="text-sm text-muted-fg">Freelancers require admin verification before applying.</div>
        </CardHeader>
        <CardContent>
          {err && <div className="mb-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm">{err}</div>}
          <form onSubmit={submit} className="space-y-3">
            <div>
              <div className="text-sm font-semibold mb-1">Name</div>
              <Input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your name" />
            </div>
            <div>
              <div className="text-sm font-semibold mb-1">Email</div>
              <Input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            <div>
              <div className="text-sm font-semibold mb-1">Password</div>
              <Input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Min 8 chars recommended" />
            </div>
            <div>
              <div className="text-sm font-semibold mb-1">Role</div>
              <Select value={role} onChange={(e)=>setRole(e.target.value)}>
                <option value="client">Client (Hire)</option>
                <option value="freelancer">Freelancer (Work)</option>
              </Select>
            </div>
            <Button disabled={loading} className="w-full">{loading ? "Creating..." : "Create account"}</Button>
          </form>
          <div className="mt-4 text-sm text-muted-fg">
            Already have an account? <Link className="text-primary font-semibold" to="/login">Log in</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
