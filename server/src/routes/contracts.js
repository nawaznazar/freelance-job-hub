import { Router } from "express";
import { requireAuth } from "../middlewares/auth.js";
import Contract from "../models/Contract.js";
import Milestone from "../models/Milestone.js";
import User from "../models/User.js";
import { notify, activity } from "../utils/log.js";

const router = Router();

router.get("/", requireAuth, async (req,res,next)=> {
  try{
    const query = req.user.role === "client" ? { client:req.user._id } :
                  req.user.role === "freelancer" ? { freelancer:req.user._id } : {};
    const contracts = await Contract.find(query).sort({ createdAt:-1 }).limit(200);

    const ids = [...new Set(contracts.flatMap(c=>[String(c.client), String(c.freelancer)]))];
    const users = await User.find({ _id:{ $in: ids } }).select("name");
    const nameById = Object.fromEntries(users.map(u=>[String(u._id), u.name]));

    const items = contracts.map(c => ({
      _id: c._id,
      job: c.job,
      title: c.title,
      price: c.price,
      etaDays: c.etaDays,
      status: c.status,
      reviewed: c.reviewed,
      clientName: nameById[String(c.client)] || "Client",
      freelancerName: nameById[String(c.freelancer)] || "Freelancer"
    }));
    res.json({ items });
  }catch(e){ next(e); }
});

router.get("/by-job/:jobId", requireAuth, async (req,res,next)=> {
  try{
    const contract = await Contract.findOne({ job:req.params.jobId });
    if(!contract) return res.json({ contract:null });

    if(req.user.role !== "admin" && String(contract.client)!==String(req.user._id) && String(contract.freelancer)!==String(req.user._id)){
      return res.status(403).json({ message:"Forbidden" });
    }

    const freelancer = await User.findById(contract.freelancer).select("name");
    res.json({ contract: {
      _id: contract._id,
      job: contract.job,
      title: contract.title,
      price: contract.price,
      etaDays: contract.etaDays,
      status: contract.status,
      freelancerName: freelancer?.name || "Freelancer"
    }});
  }catch(e){ next(e); }
});

// Create milestone (client)
router.post("/:contractId/milestones", requireAuth, async (req,res,next)=> {
  try{
    const contract = await Contract.findById(req.params.contractId);
    if(!contract) return res.status(404).json({ message:"Contract not found" });
    if(req.user.role !== "client" || String(contract.client)!==String(req.user._id)) return res.status(403).json({ message:"Forbidden" });

    const { title, amount, dueDate } = req.body;
    const ms = await Milestone.create({
      contract: contract._id,
      title: title || "Milestone",
      amount: Number(amount||0),
      dueDate: new Date(dueDate),
      status:"created"
    });

    await notify(contract.freelancer, "New milestone created", `Client created milestone "${ms.title}".`);
    await activity(contract.job, "Milestone created", `Milestone "${ms.title}" created.`);
    res.json({ milestone: ms });
  }catch(e){ next(e); }
});

export default router;
