import React from "react";
import Navbar from "./Navbar.jsx";
import { FaPlay } from "react-icons/fa";

const Home = () => {
  return (
    <div className="relative w-full h-screen  z-10">
      <Navbar />

      {/* Hero Secton */}

      <div className="w-full px-26 h-full  flex justify-center items-center">
        
        {/* ⬅️ */}
        <div className="left flex flex-col gap-7 w-1/2 h-full items-start justify-start py-22 ">
          <h4 className="font-extrabold  text-[#df6951] text-[20px] uppercase">
            Best Destinations around the world
          </h4>

          <h1 className="font-bold leading-[0.9] tracking-tighter font-[TitleFont] text-left text-nowrap text-2xl md:text-3xl lg:text-8xl text-[#181e4b] ">
            Travel,
            <div className="inline-block z-10">enjoy <img className=" bottom-0 z-0 w-80" src="../../public/Shapes/Decore.png" alt="" /></div>  <br />
            and live a new <br />
            and full life
          </h1>

          <p className="w-[80%] font-semibold text-xl text-gray-500  ">Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.</p>
       
       <div className="buttons h-[60px] flex font-sans items-center gap-3">
        <button className="rounded-xl px-6 py-4 cursor-pointer hover:scale-105 text-white font-semibold text-lg shadow-[#f1a501] bg-[#f1a501]">Find out more</button>
        <button className="flex w-[60px] h-[60px] cursor-pointer hover:scale-105 justify-center items-center p-4 rounded-full bg-[#df6951] shadow-2xl shadow-[#df6951] text-white">< FaPlay  /></button>
        <h4 className="text-lg text-gray-500">Play Demo</h4>
       </div>
        </div>










        {/* ➡️ */}
        <div className="relative right w-1/2 h-full p-4 flex justify-center items-start ">
          <img src="/images/Traveller 1.png" alt="helo image" />

          <img
            src="../../public/images/plane.png"
            alt="plan image"
            className="absolute left-14 top-14"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
