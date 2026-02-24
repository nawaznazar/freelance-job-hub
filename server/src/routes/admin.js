import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import User from "../models/User.js";
import Job from "../models/Job.js";
import Dispute from "../models/Dispute.js";
import Milestone from "../models/Milestone.js";
import Contract from "../models/Contract.js";
import Transaction from "../models/Transaction.js";
import { notify, activity } from "../utils/log.js";

const router = Router();
router.use(requireAuth, requireRole("admin"));

router.get("/verify-queue", async (req,res,next)=> {
  try{
    const items = await User.find({ role:"freelancer", isVerified:false }).select("name email createdAt role isVerified");
    res.json({ items });
  }catch(e){ next(e); }
});

router.post("/verify/:id", async (req,res,next)=> {
  try{
    const user = await User.findByIdAndUpdate(req.params.id, { isVerified:true }, { new:true }).select("name email role isVerified");
    await notify(user._id, "Account verified", "You can now apply to jobs.");
    res.json({ user });
  }catch(e){ next(e); }
});

router.get("/jobs", async (req,res,next)=> {
  try{
    const jobs = await Job.find().sort({ createdAt:-1 }).limit(300).populate("client","name");
    const items = jobs.map(j => ({ _id:j._id, title:j.title, status:j.status, clientName:j.client?.name || "Client" }));
    res.json({ items });
  }catch(e){ next(e); }
});

router.get("/jobs/:id", async (req,res,next)=> {
  try{
    const job = await Job.findById(req.params.id).populate("client","name");
    if(!job) return res.status(404).json({ message:"Not found" });
    res.json({ job: {
      _id: job._id, title: job.title, description: job.description, skills: job.skills, category: job.category, budget: job.budget,
      status: job.status, clientName: job.client?.name || "Client"
    }});
  }catch(e){ next(e); }
});

router.get("/disputes", async (req,res,next)=> {
  try{
    const ds = await Dispute.find().sort({ createdAt:-1 }).limit(300);
    const msIds = ds.map(d=>d.milestone);
    const ms = await Milestone.find({ _id:{ $in: msIds }}).select("title");
    const msTitle = Object.fromEntries(ms.map(m=>[String(m._id), m.title]));
    const items = ds.map(d => ({ _id:d._id, title:d.title, status:d.status, milestoneTitle: msTitle[String(d.milestone)] || "Milestone" }));
    res.json({ items });
  }catch(e){ next(e); }
});

router.get("/disputes/:id", async (req,res,next)=> {
  try{
    const d = await Dispute.findById(req.params.id);
    if(!d) return res.status(404).json({ message:"Not found" });
    const ms = await Milestone.findById(d.milestone).select("title");
    res.json({ dispute: { _id:d._id, title:d.title, status:d.status, reason:d.reason, milestoneTitle: ms?.title || "Milestone", resolvedAt:d.resolvedAt }});
  }catch(e){ next(e); }
});

router.post("/disputes/:id/resolve", async (req,res,next)=> {
  try{
    const { outcome, note="" } = req.body;
    const d = await Dispute.findById(req.params.id);
    if(!d) return res.status(404).json({ message:"Not found" });
    if(d.status!=="open") return res.status(400).json({ message:"Already resolved" });

    const ms = await Milestone.findById(d.milestone);
    const contract = await Contract.findById(d.contract);

    d.status="resolved"; d.outcome=outcome; d.adminNote=note; d.resolvedAt=new Date();
    await d.save();

    if(outcome==="refund_to_client"){
      ms.status="refunded"; await ms.save();
      await Transaction.create({ milestone:ms._id, contract:contract._id, client:contract.client, freelancer:contract.freelancer, type:"refund", amount:ms.amount, status:"completed", note:"Admin refund (mock)" });
      await activity(contract.job, "Dispute resolved", `Outcome: refund for "${ms.title}".`);
    }else if(outcome==="release_to_freelancer"){
      ms.status="released"; await ms.save();
      await Transaction.create({ milestone:ms._id, contract:contract._id, client:contract.client, freelancer:contract.freelancer, type:"release", amount:ms.amount, status:"completed", note:"Admin release (mock)" });
      await activity(contract.job, "Dispute resolved", `Outcome: release for "${ms.title}".`);
    }else{
      ms.status="refunded"; await ms.save();
      await Transaction.create({ milestone:ms._id, contract:contract._id, client:contract.client, freelancer:contract.freelancer, type:"refund", amount:ms.amount/2, status:"completed", note:"Admin partial refund (demo)" });
      await activity(contract.job, "Dispute resolved", `Outcome: partial refund for "${ms.title}".`);
    }

    await notify(contract.client, "Dispute resolved", `Admin resolved dispute on "${ms.title}".`);
    await notify(contract.freelancer, "Dispute resolved", `Admin resolved dispute on "${ms.title}".`);

    res.json({ ok:true });
  }catch(e){ next(e); }
});

router.get("/reports", async (req,res,next)=> {
  try{
    const users = await User.countDocuments();
    const openJobs = await Job.countDocuments({ status:"open" });
    const disputes = await Dispute.countDocuments({ status:"open" });
    const txCount = await Transaction.countDocuments();
    res.json({ users, openJobs, disputes, txCount });
  }catch(e){ next(e); }
});

export default router;
