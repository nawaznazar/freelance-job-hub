import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDB(){
  if(!env.MONGO_URL) throw new Error("Missing MONGO_URL (set server/.env from .env.example)");
  mongoose.set("strictQuery", true);
  await mongoose.connect(env.MONGO_URL);
  console.log("✅ MongoDB connected");
}
