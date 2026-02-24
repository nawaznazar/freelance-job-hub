import mongoose from "mongoose";
const contractSchema = new mongoose.Schema({
  job:{type:mongoose.Schema.Types.ObjectId,ref:"Job",required:true,unique:true},
  client:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  freelancer:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  title:{type:String,required:true},
  price:{type:Number,required:true},
  etaDays:{type:Number,required:true},
  status:{type:String,enum:["active","completed","cancelled"],default:"active"},
  reviewed:{type:Boolean,default:false},
},{timestamps:true});
export default mongoose.model("Contract", contractSchema);
