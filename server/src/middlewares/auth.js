import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { env } from "../config/env.js";

export async function requireAuth(req, res, next){
  try{
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if(!token) return res.status(401).json({ message:"Missing token" });

    const payload = jwt.verify(token, env.JWT_SECRET);
    const user = await User.findById(payload.id).select("-password");
    if(!user) return res.status(401).json({ message:"Invalid token" });

    req.user = user;
    next();
  }catch(e){
    return res.status(401).json({ message:"Unauthorized" });
  }
}

export function requireRole(role){
  return (req, res, next) => {
    if(!req.user) return res.status(401).json({ message:"Unauthorized" });
    if(req.user.role !== role) return res.status(403).json({ message:"Forbidden" });
    next();
  };
}
