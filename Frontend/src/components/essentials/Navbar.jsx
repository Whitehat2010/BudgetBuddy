import React, { useRef } from "react";
import Logo from "./Logo";
import { Menu } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const Navbar = ({ gsapTimeLine, handleSideBar }) => {
  useGSAP(() => {
    gsapTimeLine.from(".nav", {
      delay: 0.2,
      opacity: 0,
      y: 20,
      duration: 0.5,
      stagger: 0.3,
    });
  }, []);

  return (
    <div className="h-18.5  w-[90%] m-auto flex items-center justify-between">
      <div className="">
        <Logo />
      </div>
      <div className="block md:hidden">
        <button
          onClick={() => {
            handleSideBar();
          
          }}
        >
          <Menu />
        </button>
      </div>
      <div className="hidden md:block">
        <ul className="flex gap-10 text-lg font-medium">
          <li className="nav">
            <a href="#">Home</a>
          </li>
          <li className="nav">
            <a href="#">About</a>
          </li>
          <li className="nav">
            <a href="#">Services</a>
          </li>
          <li className="nav">
            <a href="#">Contact Us</a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
