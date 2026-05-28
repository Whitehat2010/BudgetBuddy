import { useState } from "react";
import react from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import axios from "axios";

const AddExpense = ({ gsapTimeLine, gettingExpenses }) => {
  const [title, setTitle] = useState("");
  const [expense, setExpense] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  let id = 1;
  async function creatingExpense() {
    const response = await axios.post("http://localhost:3000/addExpense", {
      id: id,
      title: title,
      amount: expense,
      category: category,
      date: date,
    });
    gettingExpenses();
    id++;
    setTitle("");
    setExpense("");
    setDate("");
    setCategory("");

    alert("Your Data is Succesfully Created");
  }
  useGSAP(() => {
    gsapTimeLine.from(".add-expense", {
      duration: 0.4,
      y: 20,
      opacity: 0,
      ease: "power2.out",
    });
  }, []);

  return (
    <div className="min-h-70 w-[95%] bg-[#30302e] rounded-lg flex flex-col justify-center items-start gap-3 p-4 sm:m-5 m-auto add-expense">
      <form
        className="h-full w-full"
        onSubmit={(e) => {
          e.preventDefault();
          creatingExpense();
        }}
      >
        <div>
          <h5 className="text-2xl font-medium  ">Add new expense</h5>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 h-full w-full">
          <div className="flex flex-col h-full w-full">
            <span>Title</span>
            <input
              type="text"
              placeholder="e.g. Lunch at canteen"
              className="p-1 outline-[#f4f6f873] outline-1 rounded-[5px] mt-1 focus:outline-[#f4f6f8] placeholder:text-[15px] md:placeholder:text-[lg]"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
              }}
              required
            />
          </div>
          <div className="flex flex-col h-full w-full">
            <span>Amount(₹)</span>
            <input
              type="number"
              placeholder="e.g. 10.00"
              className="p-1 outline-[#f4f6f873] outline-1 rounded-[5px] mt-1 focus:outline-[#f4f6f8] "
              value={expense}
              onChange={(e) => [setExpense(e.target.value)]}
              required
            />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 h-full w-full">
          <div className="flex flex-col h-full w-full">
            <span>Category</span>
            <select
              type="text"
              placeholder="e.g. Food"
              className="p-1 outline-[#f4f6f873] outline-1 rounded-[5px] mt-1 focus:outline-[#f4f6f8] bg-[#30302e]"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
              }}
              required
            >
              <option value="">--Select--</option>
              <option value="Food">Food</option>
              <option value="Shopping">Shopping</option>
              <option value="Transport">Transport</option>
              <option value="Entertainment">Entertaiment</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="flex flex-col h-full w-full">
            <span>Date</span>
            <input
              type="date"
              className="p-1 outline-[#f4f6f873] outline-1 rounded-[5px] mt-1 focus:outline-[#f4f6f8] "
              required
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
              }}
            
              
            />
          </div>
        </div>

        <div className="w-full mt-2">
          <button className="bg-transparent border-2 text-white font-bold w-full py-2 px-4 rounded-lg hover:bg-[#f4f6f8] hover:text-[#30302e] transition duration-200 ease-in-out">
            + Add Expense
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddExpense;
