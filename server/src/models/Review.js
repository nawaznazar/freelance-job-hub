import mongoose from "mongoose";
const reviewSchema = new mongoose.Schema({
  contract:{type:mongoose.Schema.Types.ObjectId,ref:"Contract",required:true,unique:true},
  client:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  freelancer:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  clientName:{type:String,default:""},
  contractTitle:{type:String,default:""},
  rating:{type:Number,min:1,max:5,required:true},
  text:{type:String,default:""},
},{timestamps:true});
export default mongoose.model("Review", reviewSchema);
