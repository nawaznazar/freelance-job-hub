import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import { notFound, errorHandler } from "./middlewares/error.js";
import { env } from "./config/env.js";

const app = express();
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "2mb" }));

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

export default app;
