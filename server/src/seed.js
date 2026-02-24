import bcrypt from "bcryptjs";
import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";
import User from "./models/User.js";
import Profile from "./models/Profile.js";
import Job from "./models/Job.js";
import Proposal from "./models/Proposal.js";

const PASSWORD = "Password123!";

function mkName(prefix, i){
  return `${prefix} ${i}`;
}

async function main(){
  await connectDB();

  await Promise.all([
    User.deleteMany({}),
    Profile.deleteMany({}),
    Job.deleteMany({}),
    Proposal.deleteMany({}),
  ]);

  const hash = await bcrypt.hash(PASSWORD, 10);

  const admin = await User.create({ name:"Admin", email:"admin@freelancehub.com", password:hash, role:"admin", isVerified:true });

  const clients = [];
  for(let i=1;i<=2;i++){
    clients.push(await User.create({ name: mkName("Client", i), email:`client${i}@example.com`, password:hash, role:"client", isVerified:true }));
  }

  const freelancers = [];
  for(let i=1;i<=3;i++){
    const u = await User.create({ name: mkName("Freelancer", i), email:`freelancer${i}@example.com`, password:hash, role:"freelancer", isVerified:false });
    freelancers.push(u);
    await Profile.create({ user:u._id, bio:`I am ${u.name}. I build fast, clean solutions.`, skills:["React","Node","UI"], hourlyRate: 25 + i*5, availability:"10-20 hrs/week" });
  }

  // Jobs
  const job1 = await Job.create({ client: clients[0]._id, title:"Landing page redesign", description:"Need a modern landing page with responsive sections and clear CTA.", category:"Design", skills:["Figma","UI","Tailwind"], budget:450, deadlineDays:10, status:"open" });
  const job2 = await Job.create({ client: clients[1]._id, title:"API integration (Node + MongoDB)", description:"Build CRUD endpoints + auth for a small project.", category:"Development", skills:["Node","Express","MongoDB"], budget:800, deadlineDays:14, status:"open" });

  await Proposal.create({ job: job1._id, freelancer: freelancers[0]._id, coverLetter:"Can redesign with Tailwind + accessible components. Quick delivery.", bidAmount:400, etaDays:7 });
  await Proposal.create({ job: job1._id, freelancer: freelancers[1]._id, coverLetter:"Strong UI/UX focus, will share Figma first.", bidAmount:450, etaDays:9 });
  await Proposal.create({ job: job2._id, freelancer: freelancers[2]._id, coverLetter:"Experienced in MERN auth + clean API structure.", bidAmount:750, etaDays:12 });

  console.log("✅ Seed complete");
  console.log("Login password for all demo accounts:", PASSWORD);
  console.log("Admin:", "admin@freelancehub.com");
  console.log("Clients:", "client1@example.com", "client2@example.com");
  console.log("Freelancers:", "freelancer1@example.com", "freelancer2@example.com", "freelancer3@example.com");
  process.exit(0);
}

main().catch((e)=>{ console.error(e); process.exit(1); });
