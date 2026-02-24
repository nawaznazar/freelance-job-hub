import mongoose from "mongoose";
const jobSchema = new mongoose.Schema({
  client:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  title:{type:String,required:true,trim:true},
  description:{type:String,required:true},
  category:{type:String,default:"General"},
  skills:[{type:String}],
  budget:{type:Number,required:true},
  deadlineDays:{type:Number,default:14},
  status:{type:String,enum:["open","in_progress","completed"],default:"open"},
},{timestamps:true});
export default mongoose.model("Job", jobSchema);
