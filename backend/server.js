import fs from "fs";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = "./data.json";

app.post("/expense", (req, res) => {
  const { category, amount } = req.body;
  const expenses = JSON.parse(fs.readFileSync(DATA_FILE));
  expenses.push({ category, amount });
  fs.writeFileSync(DATA_FILE, JSON.stringify(expenses, null, 2));
  res.json({ message: "Expense saved" });
});

app.post("/advice", (req, res) => {
  const { totalSpent } = req.body;
  let advice = "Your spending is healthy.";
  if (totalSpent > 5000)
    advice = "High spending detected. Reduce non-essential expenses.";
  res.json({ advice });
});

app.listen(5000, () => console.log("Server running on port 5000"));
