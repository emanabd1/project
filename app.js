import express from "express";
import gameRoutes from "./routes/gameRoutes.js";
import logger from "./middleware/logger.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(logger);   // global middleware

app.use("/games", gameRoutes);

app.listen(PORT, () => {
  console.log(`Game Store API running on port ${PORT}`);
});