import React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
const ShowingInfo = ({
  gsapTimeLine,
  largestExpense,
  totalExpense,
  numberOfExpenses,
}) => {
  useGSAP(() => {
    gsapTimeLine.from(".info-card", {
      opacity: 0,
      y: 20,
      duration: 0.5,
      stagger: 0.3,
    });
  }, []);
  return (
    <div className="w-full mt-3 mb-3 flex items-center justify-around  lg:w-250 lg:m-auto">
      <div className="h-25  md:w-50 w-30 bg-[#2e2f2f] rounded-lg flex  justify-center flex-col info-card">
        <span className="text-[15px] font-medium text-[#ffffff7f] ml-2">
          Total spent
        </span>
        <span className="text-[22px] font-medium text-[#ffffff] ml-2">
          ₹ {totalExpense}
        </span>
      </div>
      <div className="h-25 md:w-50 w-30 bg-[#2e2f2f] rounded-lg flex  justify-center flex-col info-card">
        <span className="text-[15px] font-medium text-[#ffffff7f] ml-2">
          Expenses
        </span>
        <span className="text-[22px] font-medium text-[#ffffff]  pl-4">
          {numberOfExpenses}
        </span>
      </div>
      <div className="h-25 md:w-50 w-30 bg-[#2e2f2f] rounded-lg flex  justify-center flex-col info-card">
        <span className="text-[15px] font-medium text-[#ffffff7f] ml-2">
          Highest
        </span>
        <span className="text-[22px] font-medium text-[#ffffff] ml-2">
          ₹ {largestExpense}
        </span>
      </div>
    </div>
  );
};

export default ShowingInfo;
