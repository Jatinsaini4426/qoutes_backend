import express from "express";
import dotenv from "dotenv";
import telegramRoutes from "./routes/telegram.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/telegram", telegramRoutes);

app.get("/", (req, res) => res.send("API running."));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
