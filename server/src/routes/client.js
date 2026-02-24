import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import Job from "../models/Job.js";
import Proposal from "../models/Proposal.js";
import Contract from "../models/Contract.js";
import Milestone from "../models/Milestone.js";
import Transaction from "../models/Transaction.js";
import Review from "../models/Review.js";
import User from "../models/User.js";

const router = Router();
router.use(requireAuth, requireRole("client"));

router.get("/summary", async (req,res,next)=> {
  try{
    const activeJobs = await Job.countDocuments({ client:req.user._id, status:{ $in:["open","in_progress"] }});
    const spendAgg = await Transaction.aggregate([
      { $match: { client:req.user._id, type:{ $in:["escrow_fund","release"] } } },
      { $group: { _id:null, total:{ $sum:"$amount" } } }
    ]);
    const spend = spendAgg?.[0]?.total || 0;

    const contracts = await Contract.find({ client:req.user._id }).select("_id");
    const ids = contracts.map(c=>c._id);
    const awaiting = await Milestone.countDocuments({ contract:{ $in: ids }, status:"submitted" });

    res.json({ activeJobs, spend, awaiting, alerts:0 });
  }catch(e){ next(e); }
});

router.get("/jobs", async (req,res,next)=> {
  try{
    const { status="open", q="" } = req.query;
    const query = { client:req.user._id, status };
    if(q) query.title = { $regex:String(q), $options:"i" };
    const items = await Job.find(query).sort({ createdAt:-1 }).limit(200);
    res.json({ items });
  }catch(e){ next(e); }
});

router.get("/proposals", async (req,res,next)=> {
  try{
    const jobs = await Job.find({ client:req.user._id }).select("_id title client");
    const jobMap = Object.fromEntries(jobs.map(j=>[String(j._id), j.title]));
    const jobIds = jobs.map(j=>j._id);

    const props = await Proposal.find({ job:{ $in: jobIds } }).populate("freelancer","name").sort({ createdAt:-1 }).limit(300);
    const items = props.map(p => ({
      _id: p._id,
      jobId: p.job,
      jobTitle: jobMap[String(p.job)] || "Job",
      freelancerName: p.freelancer?.name || "Freelancer",
      bidAmount: p.bidAmount,
      etaDays: p.etaDays,
      status: p.status,
      coverLetter: p.coverLetter
    }));
    res.json({ items });
  }catch(e){ next(e); }
});

router.get("/completed-contracts", async (req,res,next)=> {
  try{
    const contracts = await Contract.find({ client:req.user._id, status:"completed" }).sort({ updatedAt:-1 }).limit(200);
    const reviewed = new Set((await Review.find({ client:req.user._id }).select("contract")).map(r=>String(r.contract)));

    const fIds = contracts.map(c=>c.freelancer);
    const users = await User.find({ _id:{ $in:fIds } }).select("name");
    const nameById = Object.fromEntries(users.map(u=>[String(u._id), u.name]));

    const items = contracts.map(c => ({
      _id: c._id,
      title: c.title,
      freelancerName: nameById[String(c.freelancer)] || "Freelancer",
      reviewed: reviewed.has(String(c._id))
    }));
    res.json({ items });
  }catch(e){ next(e); }
});

export default router;
