import { Router } from "express";
import { requireAuth } from "../middlewares/auth.js";
import Thread from "../models/Thread.js";
import Message from "../models/Message.js";

const router = Router();

router.get("/threads", requireAuth, async (req,res,next)=> {
  try{
    const items = await Thread.find({ participants:req.user._id }).sort({ updatedAt:-1 }).limit(200);
    res.json({ items });
  }catch(e){ next(e); }
});

router.get("/threads/:id", requireAuth, async (req,res,next)=> {
  try{
    const thread = await Thread.findById(req.params.id);
    if(!thread) return res.status(404).json({ message:"Thread not found" });
    if(!thread.participants.some(p=>String(p)===String(req.user._id))) return res.status(403).json({ message:"Forbidden" });
    const items = await Message.find({ thread: thread._id }).sort({ createdAt:1 }).limit(1000);
    res.json({ items });
  }catch(e){ next(e); }
});

router.post("/threads/:id", requireAuth, async (req,res,next)=> {
  try{
    const thread = await Thread.findById(req.params.id);
    if(!thread) return res.status(404).json({ message:"Thread not found" });
    if(!thread.participants.some(p=>String(p)===String(req.user._id))) return res.status(403).json({ message:"Forbidden" });

    const text = String(req.body.text || "");
    const message = await Message.create({ thread: thread._id, sender:req.user._id, senderName:req.user.name, text });
    thread.lastMessage = text.slice(0,140); await thread.save();
    res.json({ message });
  }catch(e){ next(e); }
});

export default router;
