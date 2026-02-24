import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Profile from "../models/Profile.js";
import { env } from "../config/env.js";

const router = Router();
const sign = (id)=> jwt.sign({ id }, env.JWT_SECRET, { expiresIn:"7d" });

router.post("/register", async (req,res,next)=> {
  try{
    const { name, email, password, role } = req.body;
    if(!name || !email || !password || !role) return res.status(400).json({ message:"Missing fields" });
    if(!["client","freelancer","admin"].includes(role)) return res.status(400).json({ message:"Invalid role" });

    const exists = await User.findOne({ email: email.toLowerCase() });
    if(exists) return res.status(409).json({ message:"Email already used" });

    const hash = await bcrypt.hash(password, 10);
    const isVerified = role === "freelancer" ? false : true;

    const user = await User.create({ name, email: email.toLowerCase(), password: hash, role, isVerified });

    if(role === "freelancer"){
      await Profile.create({ user: user._id, bio:"", skills:[], hourlyRate:25 });
    }

    res.json({ token: sign(user._id), user: { id:user._id, name:user.name, email:user.email, role:user.role, isVerified:user.isVerified } });
  }catch(e){ next(e); }
});

router.post("/login", async (req,res,next)=> {
  try{
    const { email, password } = req.body;
    const user = await User.findOne({ email:(email||"").toLowerCase() });
    if(!user) return res.status(401).json({ message:"Invalid credentials" });
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(401).json({ message:"Invalid credentials" });
    res.json({ token: sign(user._id), user: { id:user._id, name:user.name, email:user.email, role:user.role, isVerified:user.isVerified } });
  }catch(e){ next(e); }
});

export default router;
