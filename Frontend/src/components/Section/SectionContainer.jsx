import React, { useState, useEffect } from "react";
import ShowingInfo from "./ShowingInfo";
import AddExpense from "./AddExpense";
import AllExpense from "./AllExpense";
import axios from "axios";
const SectionContainer = ({ gsapTimeLine }) => {
  const [largestExpense, setlargestExpense] = useState();
  const [expenses, setExpenses] = useState([]);
  const [totalExpense, setTotalExpense] = useState();
  const [numberOfExpenses, setNumberOfExpenses] = useState();
  function findingBiggestExpense(response) {
    if (response.data.expenses.length != 0) {
      let largest = 0;
      let total = 0;
      let count = 0;
      response.data.expenses.forEach((e) => {
        total += e.amount;
        setTotalExpense(total);
        count++;
        setNumberOfExpenses(count);
        if (e.amount > largest) {
          largest = e.amount;

          setlargestExpense(e.amount);
        }
      });
    }
    else {
      setlargestExpense(0);
      setTotalExpense(0);
      setNumberOfExpenses(0);
    }
  }
  async function gettingExpenses() {
    const response = await axios.get("http://localhost:3000/getAllExpenses");

    setExpenses(response.data.expenses);
    findingBiggestExpense(response);
  }

  useEffect(() => {
    gettingExpenses();
  }, []);

  return (
    <div className="w-[90%] m-auto min-h-[calc(100vh-94px)] flex flex-col rounded-lg bg-[#1e1f1f] p-3 ">
      <ShowingInfo
        gsapTimeLine={gsapTimeLine}
        largestExpense={largestExpense}
        totalExpense={totalExpense}
        numberOfExpenses={numberOfExpenses}
      />
      <AddExpense
        gsapTimeLine={gsapTimeLine}
        gettingExpenses={gettingExpenses}
      />
      <AllExpense
        gsapTimeLine={gsapTimeLine}
        gettingExpenses={gettingExpenses}
        expenses={expenses}
      />
    </div>
  );
};

export default SectionContainer;
