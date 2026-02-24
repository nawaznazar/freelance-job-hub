import { Router } from "express";
import { requireAuth } from "../middlewares/auth.js";
import Profile from "../models/Profile.js";
import User from "../models/User.js";

const router = Router();

router.get("/", requireAuth, async (req,res,next)=> {
  try{
    const profile = await Profile.findOne({ user:req.user._id });
    res.json({ profile });
  }catch(e){ next(e); }
});

router.post("/", requireAuth, async (req,res,next)=> {
  try{
    const { name, bio, skills, hourlyRate } = req.body;
    if(typeof name==="string" && name.trim()) await User.findByIdAndUpdate(req.user._id, { name:name.trim() });

    let profile = await Profile.findOne({ user:req.user._id });
    if(!profile){
      profile = await Profile.create({ user:req.user._id, bio:bio||"", skills:Array.isArray(skills)?skills:[], hourlyRate:Number(hourlyRate||25) });
    }else{
      if(typeof bio==="string") profile.bio=bio;
      if(Array.isArray(skills)) profile.skills=skills;
      if(hourlyRate!==undefined) profile.hourlyRate=Number(hourlyRate);
      await profile.save();
    }
    res.json({ ok:true, profile });
  }catch(e){ next(e); }
});

export default router;
