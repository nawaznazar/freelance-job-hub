import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import Proposal from "../models/Proposal.js";
import Contract from "../models/Contract.js";
import Milestone from "../models/Milestone.js";
import Transaction from "../models/Transaction.js";
import User from "../models/User.js";

const router = Router();
router.use(requireAuth, requireRole("freelancer"));

router.get("/summary", async (req,res,next)=> {
  try{
    const active = await Contract.countDocuments({ freelancer:req.user._id, status:"active" });
    const proposals = await Proposal.countDocuments({ freelancer:req.user._id, status:{ $in:["submitted","shortlisted"] } });

    const contracts = await Contract.find({ freelancer:req.user._id }).select("_id");
    const ids = contracts.map(c=>c._id);
    const upcoming = await Milestone.countDocuments({ contract:{ $in: ids }, status:{ $in:["funded","changes_requested"] } });

    const agg = await Transaction.aggregate([
      { $match: { freelancer:req.user._id, type:"release" } },
      { $group: { _id:null, total:{ $sum:"$amount" } } }
    ]);
    const available = agg?.[0]?.total || 0;
    res.json({ active, proposals, upcoming, available });
  }catch(e){ next(e); }
});

router.get("/proposals", async (req,res,next)=> {
  try{
    const props = await Proposal.find({ freelancer:req.user._id }).sort({ createdAt:-1 }).limit(300).populate("job","title client");
    const clientIds = props.map(p=>p.job?.client).filter(Boolean);
    const clients = await User.find({ _id:{ $in: clientIds } }).select("name");
    const nameById = Object.fromEntries(clients.map(c=>[String(c._id), c.name]));

    const items = props.map(p => ({
      _id: p._id,
      jobId: p.job?._id,
      jobTitle: p.job?.title || "Job",
      clientName: nameById[String(p.job?.client)] || "Client",
      bidAmount: p.bidAmount,
      etaDays: p.etaDays,
      status: p.status,
      coverLetter: p.coverLetter
    }));
    res.json({ items });
  }catch(e){ next(e); }
});

router.get("/milestones", async (req,res,next)=> {
  try{
    const contracts = await Contract.find({ freelancer:req.user._id }).select("_id title");
    const mapTitle = Object.fromEntries(contracts.map(c=>[String(c._id), c.title]));
    const ids = contracts.map(c=>c._id);
    const ms = await Milestone.find({ contract:{ $in: ids }}).sort({ createdAt:-1 }).limit(300);
    const items = ms.map(m => ({
      _id:m._id,
      contract:m.contract,
      contractTitle: mapTitle[String(m.contract)] || "Contract",
      title:m.title,
      amount:m.amount,
      dueDate:m.dueDate,
      status:m.status,
      deliveryNote:m.deliveryNote
    }));
    res.json({ items });
  }catch(e){ next(e); }
});

export default router;
