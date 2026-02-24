import mongoose from "mongoose";
const disputeSchema = new mongoose.Schema({
  milestone:{type:mongoose.Schema.Types.ObjectId,ref:"Milestone",required:true},
  contract:{type:mongoose.Schema.Types.ObjectId,ref:"Contract",required:true},
  title:{type:String,default:"Milestone dispute"},
  reason:{type:String,default:""},
  openedBy:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  status:{type:String,enum:["open","resolved"],default:"open"},
  outcome:{type:String,enum:["release_to_freelancer","refund_to_client","partial_refund",""],default:""},
  adminNote:{type:String,default:""},
  resolvedAt:{type:Date},
},{timestamps:true});
export default mongoose.model("Dispute", disputeSchema);
