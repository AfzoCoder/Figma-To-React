import React from "react";
import stepIcon1 from '../assets/images/destinationIcons/Group 7.png'
import stepIcon2 from '../assets/images/destinationIcons/Group 12.png'
import stepIcon3 from '../assets/images/destinationIcons/Group 11.png'

const ThreeSteps = () => {
  const stepsArray = [
    {
      stepImg: stepIcon1,
      stepName: "Choose Destination",
      stepDetails: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus. ",
    },
    {
      stepImg: stepIcon2,
      stepName: "Make Payment",
      stepDetails: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus. ",
    },
    {
      stepImg: stepIcon3,
      stepName: "Full Reach Airport on Selected Date",
      stepDetails: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus. ",
    },
  ];

  return (
    <div className="w-full h-screen  p-26 flex">

      <div className="left h-full w-1/2  flex flex-col gap-6">
        <h4 className="text-[18px] font-semibold text-gray-500">
          Easy and Fast
        </h4>

        <h2 className="font-[TitleFont] font-bold text-2xl tracking-tight md:text-4xl lg:text-6xl">
          Book your next trip <br /> in 3 easy steps
        </h2>

        <div className="flex flex-col gap-12">
            {stepsArray.map((step)=>{
                return <div className="flex items-start justify-start gap-8 hover:scale-105 ">
                    <img src={step.stepImg}  />
                    
                    <div>
                        <h3 className="text-[18px] font-sans font-bold text-gray-600">{step.stepName}</h3>
                        <h4 className="text-wrap  text-gray-500 text-lg leading-tight">{step.stepDetails}</h4>
                    </div>
                </div>
            })}
        </div>
      </div>



      <div className="relative rigt w-1/2 h-full flex justify-center items-center ">
      <span className="absolute -top-20 left-50 w-90 h-90 rounded-full bg-[#59B1E6] -z-10 inset-0  blur-2xl opacity-40"></span>
        <img src="/images/Image.png" className="w-[80%] object-cover"  />
      </div>
    </div>
  );
};

export default ThreeSteps;
