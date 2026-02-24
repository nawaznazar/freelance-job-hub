import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import Milestone from "../models/Milestone.js";
import Contract from "../models/Contract.js";
import Job from "../models/Job.js";
import Transaction from "../models/Transaction.js";
import Dispute from "../models/Dispute.js";
import { notify, activity } from "../utils/log.js";

const router = Router();

// Client: milestones across contracts
router.get("/", requireAuth, requireRole("client"), async (req,res,next)=> {
  try{
    const contracts = await Contract.find({ client:req.user._id }).select("_id title");
    const titleBy = Object.fromEntries(contracts.map(c=>[String(c._id), c.title]));
    const ids = contracts.map(c=>c._id);
    const ms = await Milestone.find({ contract:{ $in: ids }}).sort({ createdAt:-1 }).limit(300);
    const items = ms.map(m => ({ ...m.toObject(), contractTitle: titleBy[String(m.contract)] || "Contract" }));
    res.json({ items });
  }catch(e){ next(e); }
});

router.get("/by-job/:jobId", requireAuth, async (req,res,next)=> {
  try{
    const contract = await Contract.findOne({ job:req.params.jobId });
    if(!contract) return res.json({ items:[] });
    if(req.user.role!=="admin" && String(contract.client)!==String(req.user._id) && String(contract.freelancer)!==String(req.user._id)){
      return res.status(403).json({ message:"Forbidden" });
    }
    const items = await Milestone.find({ contract: contract._id }).sort({ createdAt:-1 });
    res.json({ items });
  }catch(e){ next(e); }
});

// Freelancer milestones list
router.get("/freelancer", requireAuth, requireRole("freelancer"), async (req,res,next)=> {
  try{
    const contracts = await Contract.find({ freelancer:req.user._id }).select("_id title");
    const titleBy = Object.fromEntries(contracts.map(c=>[String(c._id), c.title]));
    const ids = contracts.map(c=>c._id);
    const ms = await Milestone.find({ contract:{ $in: ids }}).sort({ createdAt:-1 }).limit(300);
    const items = ms.map(m => ({ ...m.toObject(), contractTitle: titleBy[String(m.contract)] || "Contract" }));
    res.json({ items });
  }catch(e){ next(e); }
});

// Fund mock escrow
router.post("/:id/fund", requireAuth, requireRole("client"), async (req,res,next)=> {
  try{
    const ms = await Milestone.findById(req.params.id);
    if(!ms) return res.status(404).json({ message:"Milestone not found" });
    const contract = await Contract.findById(ms.contract);
    if(String(contract.client)!==String(req.user._id)) return res.status(403).json({ message:"Forbidden" });
    if(ms.status!=="created") return res.status(400).json({ message:"Milestone not in created state" });

    ms.status="funded"; await ms.save();
    await Transaction.create({ milestone:ms._id, contract:contract._id, client:contract.client, freelancer:contract.freelancer, type:"escrow_fund", amount:ms.amount, status:"completed", note:"Mock escrow funded" });
    await notify(contract.freelancer, "Milestone funded", `Client funded "${ms.title}".`);
    await activity(contract.job, "Milestone funded", `Escrow funded for "${ms.title}".`);
    res.json({ ok:true });
  }catch(e){ next(e); }
});

// Freelancer submit
router.post("/:id/submit", requireAuth, requireRole("freelancer"), async (req,res,next)=> {
  try{
    const ms = await Milestone.findById(req.params.id);
    if(!ms) return res.status(404).json({ message:"Milestone not found" });
    const contract = await Contract.findById(ms.contract);
    if(String(contract.freelancer)!==String(req.user._id)) return res.status(403).json({ message:"Forbidden" });
    if(!["funded","changes_requested"].includes(ms.status)) return res.status(400).json({ message:"Not ready for submission" });

    ms.status="submitted";
    ms.deliveryNote = req.body.deliveryNote || "Delivery submitted.";
    await ms.save();
    await notify(contract.client, "Milestone submitted", `Freelancer submitted "${ms.title}" for review.`);
    await activity(contract.job, "Milestone submitted", `Milestone "${ms.title}" submitted.`);
    res.json({ ok:true });
  }catch(e){ next(e); }
});

// Client request changes
router.post("/:id/request-changes", requireAuth, requireRole("client"), async (req,res,next)=> {
  try{
    const ms = await Milestone.findById(req.params.id);
    if(!ms) return res.status(404).json({ message:"Milestone not found" });
    const contract = await Contract.findById(ms.contract);
    if(String(contract.client)!==String(req.user._id)) return res.status(403).json({ message:"Forbidden" });
    if(ms.status!=="submitted") return res.status(400).json({ message:"Milestone not submitted" });

    ms.status="changes_requested"; await ms.save();
    await notify(contract.freelancer, "Changes requested", `Client requested changes on "${ms.title}".`);
    await activity(contract.job, "Changes requested", `Client requested changes for "${ms.title}".`);
    res.json({ ok:true });
  }catch(e){ next(e); }
});

// Client approve/release
router.post("/:id/approve", requireAuth, requireRole("client"), async (req,res,next)=> {
  try{
    const ms = await Milestone.findById(req.params.id);
    if(!ms) return res.status(404).json({ message:"Milestone not found" });
    const contract = await Contract.findById(ms.contract);
    if(String(contract.client)!==String(req.user._id)) return res.status(403).json({ message:"Forbidden" });
    if(ms.status!=="submitted") return res.status(400).json({ message:"Milestone not submitted" });

    const openD = await Dispute.findOne({ milestone: ms._id, status:"open" });
    if(openD) return res.status(400).json({ message:"Cannot approve while dispute is open" });

    ms.status="released"; await ms.save();
    await Transaction.create({ milestone:ms._id, contract:contract._id, client:contract.client, freelancer:contract.freelancer, type:"release", amount:ms.amount, status:"completed", note:"Mock release" });
    await notify(contract.freelancer, "Payment released", `Client released payment for "${ms.title}".`);
    await activity(contract.job, "Payment released", `Payment released for "${ms.title}".`);

    const remaining = await Milestone.countDocuments({ contract: contract._id, status:{ $in:["created","funded","submitted","changes_requested"] } });
    if(remaining===0){
      contract.status="completed"; await contract.save();
      const job = await Job.findById(contract.job);
      if(job){ job.status="completed"; await job.save(); }
      await notify(contract.client, "Contract completed", `All milestones completed for "${contract.title}". Leave a review!`);
      await activity(contract.job, "Job completed", "All milestones released.");
    }
    res.json({ ok:true });
  }catch(e){ next(e); }
});

export default router;
