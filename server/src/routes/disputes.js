import { Router } from "express";
import { requireAuth } from "../middlewares/auth.js";
import Dispute from "../models/Dispute.js";
import Milestone from "../models/Milestone.js";
import Contract from "../models/Contract.js";
import Transaction from "../models/Transaction.js";
import { notify, activity } from "../utils/log.js";

const router = Router();

// open dispute
router.post("/", requireAuth, async (req,res,next)=> {
  try{
    const { milestoneId, reason="" } = req.body;
    const ms = await Milestone.findById(milestoneId);
    if(!ms) return res.status(404).json({ message:"Milestone not found" });
    const contract = await Contract.findById(ms.contract);
    if(req.user.role!=="admin" && String(contract.client)!==String(req.user._id) && String(contract.freelancer)!==String(req.user._id)){
      return res.status(403).json({ message:"Forbidden" });
    }
    const existing = await Dispute.findOne({ milestone: ms._id, status:"open" });
    if(existing) return res.status(409).json({ message:"Dispute already open" });

    const dispute = await Dispute.create({ milestone: ms._id, contract: contract._id, title:`Dispute: ${ms.title}`, reason, openedBy:req.user._id });
    await notify(contract.client, "Dispute opened", `Dispute opened for "${ms.title}".`);
    await notify(contract.freelancer, "Dispute opened", `Dispute opened for "${ms.title}".`);
    await activity(contract.job, "Dispute opened", `Dispute opened for "${ms.title}".`);
    res.json({ dispute });
  }catch(e){ next(e); }
});

export default router;
