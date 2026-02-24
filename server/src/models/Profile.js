import mongoose from "mongoose";
const profileSchema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,unique:true},
  bio:{type:String,default:""},
  skills:[{type:String}],
  hourlyRate:{type:Number,default:25},
  availability:{type:String,default:""},
},{timestamps:true});
export default mongoose.model("Profile", profileSchema);
