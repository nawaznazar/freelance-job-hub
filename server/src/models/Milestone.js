import mongoose from "mongoose";
const milestoneSchema = new mongoose.Schema({
  contract:{type:mongoose.Schema.Types.ObjectId,ref:"Contract",required:true},
  title:{type:String,required:true},
  amount:{type:Number,required:true},
  dueDate:{type:Date,required:true},
  status:{type:String,enum:["created","funded","submitted","changes_requested","released","refunded"],default:"created"},
  deliveryNote:{type:String,default:""},
},{timestamps:true});
export default mongoose.model("Milestone", milestoneSchema);
