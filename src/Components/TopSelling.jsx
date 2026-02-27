import React from "react";
import destination1 from "../assets/images/destinations/1.png";
import destination2 from "../assets/images/destinations/2.png";
import destination3 from "../assets/images/destinations/3.png";

const TopSelling = () => {
  const destinationsArray = [
    {
      desImg: destination1,
      desPrice: "$542k",
      desName: "Rome, Italty",
      desDetails: "10 Days Trip.",
    },
    {
      desImg: destination2,
      desPrice: "$4.2k",
      desName: "London, UK",
      desDetails: "12 Days Trip.",
    },
    {
      desImg: destination3,
      desPrice: "$15k",
      desName: "Full Europe",
      desDetails: "28 Days Trip.",
    },
  ];

  return (
    <div className=" w-full px-26 h-screen  flex flex-col justify-center items-center">
      <h4 className="text-[18px] font-semibold text-gray-500">Top Selling</h4>
      <h2 className="font-[TitleFont] font-bold text-2xl tracking-tight md:text-4xl lg:text-6xl">
        Top Destinations
      </h2>

      <div className="destinationsDiv relative flex justify-center items-center gap-10 mt-8">
        {destinationsArray.map((des) => {
          return (
            <div
              key={des.desName}
              className="relative group cursor-pointer  hover:shadow-2xl rounded-2xl bg-white shadow  "
            >
              <img src={des.desImg} className="w-full h-full object-cover" />

              <span className="w-full p-4 h-[30%] bg-white absolute bottom-0 left-0 rounded-b-2xl">
                <div className="text-xl font-semibold text-gray-600 flex justify-between items-center">
                  <h4>{des.desName}</h4>
                  <h4>{des.desPrice}</h4>
                </div>
                <h4 className="text-lg font-semibold text-gray-500 mt-4 flex gap-2 justify-start items-center">
                  <img src="/Shapes/Navigation.png" />
                  {des.desDetails}
                </h4>
              </span>
            </div>
          );
        })}

        <span className="absolute -right-16 -z-10">
          <img src="/Shapes/shapedestination.png" />
        </span>
      </div>
    </div>
  );
};

export default TopSelling;
