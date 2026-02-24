import { Router } from "express";
import { requireAuth } from "../middlewares/auth.js";
import Activity from "../models/Activity.js";
import Contract from "../models/Contract.js";

const router = Router();

router.get("/by-job/:jobId", requireAuth, async (req,res,next)=> {
  try{
    const c = await Contract.findOne({ job:req.params.jobId });
    if(c && req.user.role!=="admin" && String(c.client)!==String(req.user._id) && String(c.freelancer)!==String(req.user._id)){
      return res.status(403).json({ message:"Forbidden" });
    }
    const items = await Activity.find({ job:req.params.jobId }).sort({ createdAt:-1 }).limit(300);
    res.json({ items });
  }catch(e){ next(e); }
});

export default router;
