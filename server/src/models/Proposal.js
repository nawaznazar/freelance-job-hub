import mongoose from "mongoose";
const proposalSchema = new mongoose.Schema({
  job:{type:mongoose.Schema.Types.ObjectId,ref:"Job",required:true},
  freelancer:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  coverLetter:{type:String,default:""},
  bidAmount:{type:Number,required:true},
  etaDays:{type:Number,required:true},
  status:{type:String,enum:["submitted","shortlisted","hired","rejected"],default:"submitted"},
},{timestamps:true});
proposalSchema.index({job:1,freelancer:1},{unique:true});
export default mongoose.model("Proposal", proposalSchema);
