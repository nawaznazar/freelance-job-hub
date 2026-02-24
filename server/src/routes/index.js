import { Router } from "express";
import auth from "./auth.js";
import jobs from "./jobs.js";
import client from "./client.js";
import freelancer from "./freelancer.js";
import contracts from "./contracts.js";
import milestones from "./milestones.js";
import payments from "./payments.js";
import messages from "./messages.js";
import disputes from "./disputes.js";
import reviews from "./reviews.js";
import profile from "./profile.js";
import notifications from "./notifications.js";
import activity from "./activity.js";
import admin from "./admin.js";

const router = Router();
router.get("/health", (req,res)=>res.json({ok:true}));

router.use("/auth", auth);
router.use("/jobs", jobs);
router.use("/client", client);
router.use("/freelancer", freelancer);
router.use("/contracts", contracts);
router.use("/milestones", milestones);
router.use("/payments", payments);
router.use("/payouts", payments);
router.use("/messages", messages);
router.use("/disputes", disputes);
router.use("/reviews", reviews);
router.use("/profile", profile);
router.use("/notifications", notifications);
router.use("/activity", activity);
router.use("/admin", admin);

export default router;
