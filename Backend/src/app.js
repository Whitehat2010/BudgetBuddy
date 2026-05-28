const express = require("express");
const app = express();
const expenseModel = require("./models/expense.model");
const cors = require("cors");
app.use(express.json());
app.use(cors());

app.get("/getAllExpenses", async (req, res) => {
  const expenses = await expenseModel.find();
  res.status(200).json({
    message: "Expenses retrieved",
    expenses: expenses,
  });
});

app.post("/addExpense", async (req, res) => {
  const expense = await expenseModel.create({
    id: req.body.id,
    title: req.body.title,
    amount: req.body.amount,
    category: req.body.category,
    date: req.body.date,
  });
  

  res.status(201).json({
    message: "Expense Added",
    expense: expense,
  });
});

app.delete("/deleteExpense/:id", async (req, res) => {
  
  await expenseModel.findOneAndDelete({ _id: req.params.id });
  res.status(200).json({
    message: "Expense Deleted",
    id: req.params.id,
  });
  
});

module.exports = app;
