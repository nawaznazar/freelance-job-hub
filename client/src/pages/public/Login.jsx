import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card.jsx";
import { api, setSession } from "../../lib/api.js";
import { roleHome } from "../../lib/roles.js";

export default function Login(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [err,setErr]=useState("");
  const [loading,setLoading]=useState(false);
  const nav = useNavigate();

  const submit = async (e)=>{
    e.preventDefault();
    setErr("");
    setLoading(true);
    try{
      const data = await api.publicPost("/auth/login", { email, password });
      setSession(data.token, data.user);
      nav(roleHome(data.user.role));
    }catch(ex){ setErr(ex.message); }
    finally{ setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Log in</CardTitle>
        </CardHeader>
        <CardContent>
          {err && <div className="mb-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm">{err}</div>}
          <form onSubmit={submit} className="space-y-3">
            <div>
              <div className="text-sm font-semibold mb-1">Email</div>
              <Input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            <div>
              <div className="text-sm font-semibold mb-1">Password</div>
              <Input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            <Button disabled={loading} className="w-full">{loading ? "Signing in..." : "Sign in"}</Button>
          </form>
          <div className="mt-4 text-sm text-muted-fg">
            New here? <Link className="text-primary font-semibold" to="/register">Create an account</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
