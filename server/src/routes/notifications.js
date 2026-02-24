import { Router } from "express";
import { requireAuth } from "../middlewares/auth.js";
import Notification from "../models/Notification.js";

const router = Router();

router.get("/", requireAuth, async (req,res,next)=> {
  try{
    const items = await Notification.find({ user:req.user._id }).sort({ createdAt:-1 }).limit(300);
    res.json({ items });
  }catch(e){ next(e); }
});

router.post("/:id/read", requireAuth, async (req,res,next)=> {
  try{
    const n = await Notification.findById(req.params.id);
    if(!n) return res.status(404).json({ message:"Not found" });
    if(String(n.user)!==String(req.user._id)) return res.status(403).json({ message:"Forbidden" });
    n.read=true; await n.save();
    res.json({ ok:true });
  }catch(e){ next(e); }
});

export default router;
