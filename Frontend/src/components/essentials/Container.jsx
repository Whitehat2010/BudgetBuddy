import React, { useState } from "react";
import Navbar from "./Navbar";
import SectionContainer from "../Section/SectionContainer";
import gsap from "gsap";
import Sidebar from "./Sidebar";

const Container = () => {
  const tl = gsap.timeline();
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  function handleSideBar() {
    if (isNavbarOpen == true) setIsNavbarOpen(false);
    else setIsNavbarOpen(true);
   
  }
  return (
    <div>
      <Sidebar handleSideBar={handleSideBar} isOpenSideBar={isNavbarOpen} />
      <Navbar gsapTimeLine={tl} handleSideBar={handleSideBar} />
      <SectionContainer gsapTimeLine={tl} />
    </div>
  );
};

export default Container;
