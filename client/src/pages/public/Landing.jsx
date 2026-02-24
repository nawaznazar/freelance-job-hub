import React from "react";
import { Link } from "react-router-dom";
import Button from "../../components/ui/Button.jsx";
import { Card, CardContent } from "../../components/ui/Card.jsx";

export default function Landing(){
  return (
    <div className="min-h-screen bg-bg text-fg">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <header className="flex items-center justify-between">
          <div className="font-extrabold text-lg tracking-tight">Freelance<span className="text-primary">Hub</span></div>
          <div className="flex gap-2">
            <Link to="/login"><Button variant="ghost">Log in</Button></Link>
            <Link to="/register"><Button>Sign up</Button></Link>
          </div>
        </header>

        <div className="mt-10 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-sm text-muted-fg">
              Two-sided marketplace • Mock escrow • Polling chat
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight">
              Hire talent or find work — in one clean, simple platform.
            </h1>
            <p className="mt-3 text-muted-fg text-lg">
              Post jobs, review proposals, hire, fund milestones, message in-app, release payments, and leave verified reviews.
            </p>
            <div className="mt-6 flex gap-3">
              <Link to="/register"><Button>Get started</Button></Link>
              <Link to="/login"><Button variant="ghost">I already have an account</Button></Link>
            </div>

            <div className="mt-8 grid sm:grid-cols-3 gap-3">
              {[
                ["Fast onboarding","Register and start in minutes."],
                ["Milestones","Split work into clear checkpoints."],
                ["Trusted reviews","Verified after completion."],
              ].map(([t,d])=>(
                <Card key={t}>
                  <CardContent className="p-4">
                    <div className="font-semibold">{t}</div>
                    <div className="text-sm text-muted-fg mt-1">{d}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Card className="overflow-hidden">
            <div className="p-6 bg-gradient-to-br from-primary/15 to-transparent">
              <div className="text-sm font-semibold text-muted-fg">How it works</div>
              <div className="mt-2 text-xl font-bold">Jobs → Proposals → Contract → Milestones → Release → Review</div>
              <div className="mt-4 grid gap-3">
                {[
                  ["Clients", "Post a job, shortlist proposals, hire and fund milestones."],
                  ["Freelancers", "Browse jobs, send proposals, deliver work and get paid."],
                  ["Admins", "Verify freelancers, handle disputes, monitor activity."],
                ].map(([t,d])=>(
                  <div key={t} className="rounded-2xl border border-border bg-card p-4">
                    <div className="font-semibold">{t}</div>
                    <div className="text-sm text-muted-fg mt-1">{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <footer className="mt-16 py-10 text-sm text-muted-fg border-t border-border">
          2026 FreelanceHub &copy;
        </footer>
      </div>
    </div>
  );
}
