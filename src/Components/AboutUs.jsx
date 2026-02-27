import React from "react";

const AboutUs = () => {
  return (
    <div className="w-full h-screen p-26  flex flex-col">
      <div className="firstDiv w-full h-[80%] flex">
        <div className="left w-1/2 h-full flex flex-col  items-start justify-center">
          <div className="top w-full h-1/2">
            <h4 className="text-[18px] uppercase font-semibold text-gray-500">
              Testimonials
            </h4>
            <h2 className="font-[TitleFont] font-bold text-2xl tracking-tight md:text-4xl lg:text-6xl">
              What people say <br /> about Us.
            </h2>
          </div>

          <div className="btm flex w-full h-1/2 items-start justify-start gap-6">
            <h5 className="w-3 h-3 rounded-full bg-gray-600"></h5>
            <h5 className="w-3 h-3 rounded-full bg-gray-400"></h5>
            <h5 className="w-3 h-3 rounded-full bg-gray-400"></h5>
          </div>
        </div>

        <div className="right w-1/2 h-full">
          <img src="/images/aboutUS.png" />
        </div>
      </div>

      <div className="secondDiv w-full h-[20%]  flex gap-3 justify-center items-center">
        <div className="bg-white shadow hover:scale-105 hover:shadow-2xl rounded-xl  h-25 w-60 flex justify-center items-center grayscale hover:grayscale-0">
          <img src="/images/clientsCompanies/image 27.png" />
        </div>
        <div className="bg-white shadow hover:scale-105 hover:shadow-2xl rounded-xl  h-25 w-60 flex justify-center items-center grayscale hover:grayscale-0">
          <img src="/images/clientsCompanies/image 28.png" />
        </div>
        <div className="bg-white shadow hover:scale-105 hover:shadow-2xl rounded-xl  h-25 w-60 flex justify-center items-center grayscale hover:grayscale-0">
          <img src="/images/clientsCompanies/image 29.png" />
        </div>
        <div className="bg-white shadow hover:scale-105 hover:shadow-2xl rounded-xl  h-25 w-60 flex justify-center items-center grayscale hover:grayscale-0">
          <img src="/images/clientsCompanies/image 30.png" />
        </div>
        <div className="bg-white shadow hover:scale-105 hover:shadow-2xl rounded-xl  h-25 w-60 flex justify-center items-center grayscale hover:grayscale-0">
          <img src="/images/clientsCompanies/image 31.png" />
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
