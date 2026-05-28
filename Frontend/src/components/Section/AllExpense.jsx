import React, { useEffect, useState } from "react";

import RecentExpense from "./RecentExpense";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import axios from "axios";
const AllExpense = ({ gsapTimeLine, gettingExpenses, expenses }) => {
  useGSAP(() => {
    gsapTimeLine.from(".showData", {
      delay: 0.2,
      opacity: 0,
      y: 20,
      duration: 0.5,
    });
  }, []);
  return (
    <div className=" mb-0 w-[95%] m-auto mt-3 showData">
      <div className="flex justify-between items-center pb-3">
        <h6 className="md:text-xl text-[16px] font-medium">Recent expenses</h6>
        <div className="flex gap-5 md:text-lg text-[12px]">
          <button className="px-4 py-1 bg-amber-600 text-white rounded-2xl">
            All
          </button>
          <button className="px-4 py-1 bg-amber-600 text-white rounded-2xl">
            Food
          </button>
          <button className="px-4 py-1 bg-amber-600 text-white rounded-2xl">
            Transport
          </button>
        </div>
      </div>
      <div>
        <ul className="overflow-y-auto h-82.5 noscroll">
          {expenses.map((e, inx) => {
            return (
              <RecentExpense
                data={e}
                gettingExpenses={gettingExpenses}
                key={inx}
              />
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default AllExpense;
