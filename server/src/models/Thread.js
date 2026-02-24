import mongoose from "mongoose";
const threadSchema = new mongoose.Schema({
  contract:{type:mongoose.Schema.Types.ObjectId,ref:"Contract",required:true,unique:true},
  participants:[{type:mongoose.Schema.Types.ObjectId,ref:"User"}],
  title:{type:String,default:"Contract thread"},
  context:{type:String,default:""},
  lastMessage:{type:String,default:""},
  jobTitle:{type:String,default:""},
},{timestamps:true});
export default mongoose.model("Thread", threadSchema);
