import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Button from "../ui/Button.jsx";
import { getUser, clearSession } from "../../lib/api.js";

const navs = {
  client: [
    ["Dashboard","/client/dashboard"],
    ["Jobs","/client/jobs"],
    ["Post Job","/client/post-job"],
    ["Proposals","/client/proposals"],
    ["Milestones","/client/milestones"],
    ["Payments","/client/payments"],
    ["Messages","/client/messages"],
    ["Reviews","/client/reviews"],
    ["Settings","/client/settings"],
  ],
  freelancer: [
    ["Dashboard","/freelancer/dashboard"],
    ["Browse","/freelancer/browse"],
    ["Proposals","/freelancer/proposals"],
    ["Contracts","/freelancer/contracts"],
    ["Milestones","/freelancer/milestones"],
    ["Payouts","/freelancer/payouts"],
    ["Messages","/freelancer/messages"],
    ["Profile","/freelancer/profile"],
    ["Settings","/freelancer/settings"],
  ],
  admin: [
    ["Dashboard","/admin/dashboard"],
    ["Verify","/admin/verify"],
    ["Jobs","/admin/jobs"],
    ["Disputes","/admin/disputes"],
    ["Reports","/admin/reports"],
    ["Settings","/admin/settings"],
  ],
  shared: [
    ["Messages","/shared/messages"],
    ["Notifications","/shared/notifications"],
    ["Settings","/shared/settings"],
  ]
};

export default function AppShell({ role, children }){
  const user = getUser();
  const navigate = useNavigate();
  const list = navs[role] || [];

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", document.documentElement.classList.contains("dark") ? "dark" : "light");
  };

  const logout = () => {
    clearSession();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-bg text-fg">
      <div className="flex">
        <aside className="hidden md:flex md:w-64 md:flex-col border-r border-border bg-card">
          <div className="p-5 border-b border-border">
            <Link to="/" className="font-extrabold text-lg tracking-tight">Freelance<span className="text-primary">Hub</span></Link>
            <div className="mt-2 text-xs text-muted-fg">Role: <span className="font-semibold">{role}</span></div>
          </div>
          <nav className="p-3 flex-1">
            <div className="text-xs font-semibold text-muted-fg px-3 py-2">Navigation</div>
            {list.map(([label, href])=>(
              <NavLink
                key={href}
                to={href}
                className={({isActive})=>`block rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  isActive ? "bg-muted" : "hover:bg-muted"
                }`}
              >
                {label}
              </NavLink>
            ))}
            <div className="mt-4 text-xs font-semibold text-muted-fg px-3 py-2">Shared</div>
            {navs.shared.map(([label, href])=>(
              <NavLink
                key={href}
                to={href}
                className={({isActive})=>`block rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  isActive ? "bg-muted" : "hover:bg-muted"
                }`}
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="p-4 border-t border-border flex items-center justify-between gap-2">
            <Button variant="ghost" onClick={toggleTheme}>Theme</Button>
            <Button variant="ghost" onClick={logout}>Logout</Button>
          </div>
        </aside>

        <main className="flex-1">
          <header className="sticky top-0 z-40 backdrop-blur bg-bg/80 border-b border-border">
            <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
              <div className="flex flex-col">
                <div className="text-sm text-muted-fg">Welcome</div>
                <div className="font-semibold">{user?.name || "User"}</div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" onClick={toggleTheme} className="md:hidden">Theme</Button>
                <Button variant="ghost" onClick={()=>navigate("/shared/notifications")}>Notifications</Button>
                <Button variant="ghost" onClick={logout} className="md:hidden">Logout</Button>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-6xl px-4 py-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
