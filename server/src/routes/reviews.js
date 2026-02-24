import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import Review from "../models/Review.js";
import Contract from "../models/Contract.js";
import User from "../models/User.js";
import { notify, activity } from "../utils/log.js";

const router = Router();

router.post("/", requireAuth, requireRole("client"), async (req,res,next)=> {
  try{
    const { contractId, rating, text="" } = req.body;
    const contract = await Contract.findById(contractId);
    if(!contract) return res.status(404).json({ message:"Contract not found" });
    if(String(contract.client)!==String(req.user._id)) return res.status(403).json({ message:"Forbidden" });
    if(contract.status!=="completed") return res.status(400).json({ message:"Contract not completed" });

    const freelancer = await User.findById(contract.freelancer).select("name");
    const review = await Review.create({
      contract: contract._id,
      client: contract.client,
      freelancer: contract.freelancer,
      clientName: req.user.name,
      contractTitle: contract.title,
      rating: Number(rating),
      text
    });
    contract.reviewed = true; await contract.save();
    await notify(contract.freelancer, "New review received", `Client left you a ${review.rating}★ review.`);
    await activity(contract.job, "Review posted", `Client left a ${review.rating}★ review.`);
    res.json({ review });
  }catch(e){
    if(String(e.message||"").includes("duplicate key")) return res.status(409).json({ message:"Review already submitted" });
    next(e);
  }
});

router.get("/user/:userId", requireAuth, async (req,res,next)=> {
  try{
    const items = await Review.find({ freelancer:req.params.userId }).sort({ createdAt:-1 }).limit(300);
    res.json({ items });
  }catch(e){ next(e); }
});

export default router;
