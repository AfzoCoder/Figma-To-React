import React from "react";
import { CiMail } from "react-icons/ci";

const Email = () => {
  return (
    <div className=" w-full h-screen p-26 flex justify-center items-center">
      <div className="relative w-full h-[80%] bg-[#f9f7fe] rounded-b-3xl rounded-tl-[120px] flex flex-col gap-12 justify-center items-center">
        <h2 className="text-4xl font-bold text-gray-500 text-center">
          Subscribe to get information, latest news and other <br />
          interesting offers about Jadoo
        </h2>

        <div className="flex w-full justify-center items-center gap-3">
          <div className="bg-white px-12 py-6 w-1/3 flex gap-3 text-xl justify-center items-center">
            <CiMail className="text-2xl" />
            <input
              type="text"
              className="bg-white  w-full outline-0"
              placeholder="Your email"
            />
          </div>
          <button className="px-12 py-6 rounded-md  bg-[#ff8c6b] text-white hover:saturate-105 hover:shadow-2xl cursor-pointer font-semibold text-lg">
            Subscribe
          </button>
        </div>

        <span>
          <img
            src="/images/sendTEXT.png"
            className="absolute -top-3 -right-4"
          />
        </span>
        <span>
          <img
            src="/Shapes/emailShape.png"
            className="absolute top-0 right-0"
          />
        </span>
        <span>
          <img
            src="/Shapes/emailShape.png"
            className="absolute -bottom-10 left-0 rotate-90"
          />
        </span>
      </div>
    </div>
  );
};

export default Email;
