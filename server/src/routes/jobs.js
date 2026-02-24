import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import Job from "../models/Job.js";
import Proposal from "../models/Proposal.js";
import Contract from "../models/Contract.js";
import Thread from "../models/Thread.js";
import User from "../models/User.js";
import { notify, activity } from "../utils/log.js";

const router = Router();

// Create job (client)
router.post("/", requireAuth, requireRole("client"), async (req,res,next)=> {
  try{
    const { title, description, category, skills, budget, deadlineDays } = req.body;
    if(!title || !description || !budget) return res.status(400).json({ message:"Missing fields" });
    const job = await Job.create({
      client: req.user._id,
      title, description,
      category: category || "General",
      skills: Array.isArray(skills)?skills:[],
      budget: Number(budget),
      deadlineDays: Number(deadlineDays || 14)
    });
    await activity(job._id, "Job posted", `Client posted "${job.title}".`);
    res.json({ job });
  }catch(e){ next(e); }
});

// Browse jobs (auth)
router.get("/", requireAuth, async (req,res,next)=> {
  try{
    const { status="open", q="" } = req.query;
    const query = { status };
    if(q) query.title = { $regex: String(q), $options:"i" };
    const items = await Job.find(query).sort({ createdAt:-1 }).limit(100);
    res.json({ items });
  }catch(e){ next(e); }
});

router.get("/:id", requireAuth, async (req,res,next)=> {
  try{
    const job = await Job.findById(req.params.id);
    if(!job) return res.status(404).json({ message:"Job not found" });
    res.json({ job });
  }catch(e){ next(e); }
});

// Submit proposal (freelancer)
router.post("/:id/proposals", requireAuth, requireRole("freelancer"), async (req,res,next)=> {
  try{
    if(!req.user.isVerified) return res.status(403).json({ message:"Freelancer must be verified by admin" });

    const job = await Job.findById(req.params.id);
    if(!job || job.status !== "open") return res.status(400).json({ message:"Job not open" });

    const { coverLetter="", bidAmount, etaDays } = req.body;
    const proposal = await Proposal.create({
      job: job._id,
      freelancer: req.user._id,
      coverLetter,
      bidAmount: Number(bidAmount || job.budget),
      etaDays: Number(etaDays || job.deadlineDays),
    });

    await notify(job.client, "New proposal received", `A freelancer applied to "${job.title}".`);
    await activity(job._id, "Proposal submitted", `${req.user.name} submitted a proposal.`);
    res.json({ proposal });
  }catch(e){
    if(String(e.message||"").includes("duplicate key")) return res.status(409).json({ message:"You already applied to this job." });
    next(e);
  }
});

// List proposals for job (client)
router.get("/:id/proposals", requireAuth, requireRole("client"), async (req,res,next)=> {
  try{
    const job = await Job.findById(req.params.id);
    if(!job) return res.status(404).json({ message:"Job not found" });
    if(String(job.client) !== String(req.user._id)) return res.status(403).json({ message:"Forbidden" });

    const items = await Proposal.find({ job: job._id }).populate("freelancer","name email").sort({ createdAt:-1 });
    res.json({ items });
  }catch(e){ next(e); }
});

// Hire (client)
router.post("/:id/hire", requireAuth, requireRole("client"), async (req,res,next)=> {
  try{
    const job = await Job.findById(req.params.id);
    if(!job) return res.status(404).json({ message:"Job not found" });
    if(String(job.client) !== String(req.user._id)) return res.status(403).json({ message:"Forbidden" });
    if(job.status !== "open") return res.status(400).json({ message:"Job is not open" });

    const { proposalId } = req.body;
    const proposal = await Proposal.findById(proposalId).populate("freelancer","name");
    if(!proposal || String(proposal.job) !== String(job._id)) return res.status(400).json({ message:"Invalid proposal" });

    const existing = await Contract.findOne({ job: job._id });
    if(existing) return res.status(409).json({ message:"Contract already exists for this job" });

    await Proposal.updateMany({ job: job._id }, { $set: { status:"rejected" } });
    await Proposal.findByIdAndUpdate(proposal._id, { status:"hired" });

    const contract = await Contract.create({
      job: job._id,
      client: job.client,
      freelancer: proposal.freelancer._id,
      title: job.title,
      price: proposal.bidAmount,
      etaDays: proposal.etaDays,
      status:"active"
    });

    const thread = await Thread.create({
      contract: contract._id,
      participants: [job.client, proposal.freelancer._id],
      title: `Chat: ${job.title}`,
      context: "Contract messaging",
      jobTitle: job.title
    });

    job.status = "in_progress";
    await job.save();

    await notify(proposal.freelancer._id, "You were hired!", `Client hired you for "${job.title}".`);
    await notify(job.client, "Freelancer hired", `You hired ${proposal.freelancer.name}.`);
    await activity(job._id, "Freelancer hired", `Contract created with ${proposal.freelancer.name}.`);

    res.json({ contract, thread });
  }catch(e){ next(e); }
});

export default router;
