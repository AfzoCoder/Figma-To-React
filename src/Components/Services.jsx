import React from "react";
import service1 from "../assets/images/Group 48.png";
import service2 from "../assets/images/Group 48.png";
import service3 from "../assets/images/Group 50.png";
import service4 from "../assets/images/Group 49.png";





const Services = () => {
  const servicesArray = [
    {
      serImg: service1,
      serName: "Calculated Weather",
      serDetails:
        "Built Wicket longer admire do barton vanity itself do in it.",
    },
    {
      serImg: service2,
      serName: "Best Flights",
      serDetails:
        "Engrossed listening. Park gate sell they west hard for the.",
    },
    {
      serImg: service3,
      serName: "Local Events",
      serDetails:
        "Barton vanity itself do in it. Preferd to men it engrossed listening. ",
    },
    {
      serImg: service4,
      serName: "Customization",
      serDetails:
        "We deliver outsourced aviation services formilitary customers" },
  ];

  return (
    <div className="w-full px-26 h-screen  flex flex-col justify-center items-center">
      <h4 className="text-[18px] font-semibold text-gray-500">CATEGORY</h4>
      <h2 className="font-[TitleFont] font-bold text-2xl tracking-tight md:text-4xl lg:text-6xl">
        We Offer Best Services
      </h2>

      <div className="services flex justify-center items-center gap-8">
        {servicesArray.map((ser, )=>{
            return     <div key={ser.serName} className="relative group cursor-pointer  hover:shadow-2xl rounded-3xl bg-white shadow p-4 flex gap-3 flex-col justify-center items-center">
               
            <div className="imgDiv">
                <img src={ser.serImg}  />
            </div>
               
                <h3 className="font-sans text-xl font-semibold">{ser.serName}</h3>
                <p className="text-lg font-semibold text-gray-500">{ser.serDetails}</p>

                <span><img src="../../public/Shapes/redShape.png" className="absolute hidden bottom-[-10%] left-[-10%] group-hover:inline  -z-10" alt="" /></span>
            </div>
        })}
      </div>
    </div>
  );
};

export default Services;
