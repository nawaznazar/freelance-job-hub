import mongoose from "mongoose";
const messageSchema = new mongoose.Schema({
  thread:{type:mongoose.Schema.Types.ObjectId,ref:"Thread",required:true},
  sender:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  senderName:{type:String,required:true},
  text:{type:String,default:""},
},{timestamps:true});
export default mongoose.model("Message", messageSchema);
