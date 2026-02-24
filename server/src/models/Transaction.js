import mongoose from "mongoose";
const txSchema = new mongoose.Schema({
  milestone:{type:mongoose.Schema.Types.ObjectId,ref:"Milestone"},
  contract:{type:mongoose.Schema.Types.ObjectId,ref:"Contract"},
  client:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
  freelancer:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
  type:{type:String,enum:["escrow_fund","release","refund"],required:true},
  amount:{type:Number,required:true},
  status:{type:String,enum:["pending","completed"],default:"completed"},
  note:{type:String,default:""},
},{timestamps:true});
export default mongoose.model("Transaction", txSchema);
