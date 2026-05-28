const mongoose = require("mongoose");
const { Schema } = require("mongoose");



const expenseSchema = new Schema({
  id: Number,
  title: String,
  amount: Number,
  category: String,
  date: String,
});

const expenseModel = mongoose.model("Expense", expenseSchema);

module.exports = expenseModel;
