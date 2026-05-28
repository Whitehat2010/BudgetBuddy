import React from "react";
import Logo from "./Logo";
import { X } from "lucide-react";
const Sidebar = (props) => {
 
  return (
    <div
      className={`${props.isOpenSideBar ? "min-h-full sm:w-[40%] w-full  translate-x-0 " : " min-h-full sm:w-[40%] w-full transform -translate-x-full"} md:hidden md:-translate-x-full fixed top-0 left-0 z-50 bg-[#ffffff2a] backdrop-blur-[20px] transform  transition-all duration-500 ease-in-out`}
    >
      <div className="flex justify-between items-center p-2">
        <Logo />
        <div className="text-xl">
          <button
            className="text-2xl"
            onClick={() => {
              props.handleSideBar();
            
            }}
          >
            <X />
          </button>
        </div>
      </div>
      <ul className="items-center list-none w-[90%] m-auto  text-[17px]">
        <li className="p-3 bg-[#ffffff2a] backdrop-blur-[20px] rounded-xl mb-4">
          <a href="#">Home</a>
        </li>
        <li className="p-3 bg-[#ffffff2a] backdrop-blur-[20px] rounded-xl mb-4">
          <a href="#">About</a>
        </li>
        <li className="p-3 bg-[#ffffff2a] backdrop-blur-[20px] rounded-xl mb-4">
          <a href="#">Services</a>
        </li>
        <li className="p-3 bg-[#ffffff2a] backdrop-blur-[20px] rounded-xl mb-4">
          <a href="#">Contact Us</a>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
