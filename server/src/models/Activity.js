import mongoose from "mongoose";
const activitySchema = new mongoose.Schema({
  job:{type:mongoose.Schema.Types.ObjectId,ref:"Job",required:true},
  title:{type:String,required:true},
  body:{type:String,default:""},
},{timestamps:true});
export default mongoose.model("Activity", activitySchema);
