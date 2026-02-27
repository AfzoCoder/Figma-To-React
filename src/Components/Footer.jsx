import React from "react";

const Footer = () => {
  return (
    <div className="w-full h-[40vh] px-26   flex justify-between items-start">
      {/* 1️⃣ */}
      <div className="flex-1 ">
        <h2 className="logo flex-1 text-5xl  font-[LogoFont] ">
          Jad<span className="text-black tracking-tighter">oo</span>
        </h2>
        <h4 className="text-sm mt-3 font-semibold text-wrap text-gray-500 ">Book your trip in minute, get full
Control for much longer.
</h4>
      </div>


{/* 2️⃣ COMPANY*/}
      <ul className="flex-1 ">
        <li className="font-bold text-2xl mb-6 ">Company</li>
        <li className=" text-gray-500 font-semibold text-lg mt-2">About</li>
        <li className=" text-gray-500 font-semibold text-lg mt-2">Careers</li>
        <li className=" text-gray-500 font-semibold text-lg mt-2">Mobile</li>
      </ul>

     {/* 3️⃣ */}
      <ul className="flex-1 ">
        <li className="font-bold text-2xl mb-6 ">Contact</li>
        <li className=" text-gray-500 font-semibold text-lg mt-2">Help/ FAQ</li>
        <li className=" text-gray-500 font-semibold text-lg mt-2">Press</li>
        <li className=" text-gray-500 font-semibold text-lg mt-2">Affilates</li>
      </ul>


      {/* 4️⃣ */}
      <ul className="flex-1 ">
        <li className="font-bold text-2xl mb-6 ">More</li>
        <li className=" text-gray-500 font-semibold text-lg mt-2">Airlinefees</li>
        <li className=" text-gray-500 font-semibold text-lg mt-2">Airline</li>
        <li className=" text-gray-500 font-semibold text-lg mt-2">Low face tips</li>
      </ul>

      <div className="flex-1">
       <img src="../../public/images/Outbound.png" alt="" />
      </div>


    </div>
  );
};

export default Footer;
