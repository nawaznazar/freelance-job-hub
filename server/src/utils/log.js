import Notification from "../models/Notification.js";
import Activity from "../models/Activity.js";

export async function notify(userId, title, body=""){
  try{ await Notification.create({ user: userId, title, body }); }catch{}
}
export async function activity(jobId, title, body=""){
  try{ await Activity.create({ job: jobId, title, body }); }catch{}
}
