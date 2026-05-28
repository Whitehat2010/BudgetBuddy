import React from "react";
import { Trash } from "lucide-react";
import axios from "axios";
const RecentExpense = (e) => {
 
  let image;

  if (e.data.category === "Shopping") image = "🛍️";
  else if (e.data.category === "Food") image = "🍔";
  else if (e.data.category === "Transport") image = "🚌";
  else if (e.data.category === "Entertaiment") image = "🎬";
  else image = "📦";
  async function deleteExpense() {
    const response = await axios.delete(
      `http://localhost:3000/deleteExpense/${e.data._id}`,
    );
    e.gettingExpenses();
  }
  return (
    <li id={`${e.data._id}`}>
      <div className="flex flex-col gap-4  items-center mt-3">
        <div className="flex w-full h-16.25 bg-[#ffffff64] justify-between items-center rounded-lg p-3 md:text-[20px] text-[12px] font-medium">
          <div className="flex gap-1.5 items-center">
            <div className="px-3 py-2 bg-amber-100 rounded-lg text-[16px]">
              {image}
            </div>
            <div>
              <div>
                <span className="uppercase">{e.data.title}</span>
              </div>
              <div className="text-[13px] font-extralight text-[#ffffffc8] ">
                <span>{e.data.date}</span>
              </div>
            </div>

            <div className="-translate-y-2.5 md:text-[15px] text-[10px] bg-amber-700 px-2 rounded-2xl">
              <span>{e.data.category}</span>
            </div>
          </div>
          <div className="flex gap-3 items-center justify-center">
            <div>
              <span className="md:text-xl text-lg font-bold">
                ₹{e.data.amount}
              </span>
            </div>
            <div className="px-2 py-2 bg-amber-700 rounded-lg">
              <button
                onClick={() => {
                  deleteExpense();
                }}
              >
                <Trash />
              </button>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};

export default RecentExpense;
