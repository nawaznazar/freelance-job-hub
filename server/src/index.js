import app from "./app.js";
import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";

(async () => {
  await connectDB();
  app.listen(env.PORT, () => console.log(`✅ API running on http://localhost:${env.PORT}`));
})();
