import express from "express";
import dotenv from "dotenv";
import routerAgents from "./routes/agent.route.js";
import routerAuth from "./routes/auth.route.js";
import routerMissions from "./routes/mission.route.js";

dotenv.config();
const app = express();
app.use(express.json());

app.use("/auth", routerAuth);

app.use("/agents", routerAgents);

app.use("/missions", routerMissions);

app.get("/", (req, res) => {
  res.json({ message: "API S.P.I.O.N." });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Serveur sur le http://localhost:${PORT}/`);
});
