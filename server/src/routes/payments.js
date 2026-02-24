import { Router } from "express";
import { requireAuth } from "../middlewares/auth.js";
import Transaction from "../models/Transaction.js";
import Milestone from "../models/Milestone.js";

const router = Router();

router.get("/ledger", requireAuth, async (req,res,next)=> {
  try{
    const query = req.user.role==="client" ? { client:req.user._id } :
                  req.user.role==="freelancer" ? { freelancer:req.user._id } : {};
    const txs = await Transaction.find(query).sort({ createdAt:-1 }).limit(500);
    const msIds = txs.map(t=>t.milestone).filter(Boolean);
    const ms = await Milestone.find({ _id:{ $in: msIds }}).select("title");
    const titleBy = Object.fromEntries(ms.map(m=>[String(m._id), m.title]));
    const items = txs.map(t => ({
      _id:t._id, type:t.type, amount:t.amount, status:t.status,
      milestoneTitle: titleBy[String(t.milestone)] || "—",
      createdAt:t.createdAt
    }));
    const summary = {
      pending: 0,
      available: items.filter(i=>i.type==="release").reduce((s,i)=>s+i.amount,0),
      paid: 0
    };
    res.json({ items, summary });
  }catch(e){ next(e); }
});

export default router;
