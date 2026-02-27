import React from 'react'
import Home from './Components/Home.jsx'
import Services from './Components/Services.jsx'
import TopSelling from './Components/topSelling.jsx'
import ThreeSteps from './Components/ThreeSteps.jsx'
import AboutUs from './Components/AboutUs.jsx'
import Email from './Components/Email.jsx'
import Footer from './Components/Footer.jsx'


const App = () => {
  return (
    <div className='relative w-full min-h-screen flex flex-col justify-start items-center overflow-x-hidden'>
      {/* shape */}
      <div className=''>
        <img src="../public/Shapes/Decore.svg" className='-rotate-5 w-[70vw] md:w-[50vw] absolute top-[-6vw] right-[-3vw] z-0'  />
      </div>

      <Home/>
      <Services/>
      <TopSelling/>
      <ThreeSteps/>
      <AboutUs/>
      <Email/>
      <Footer/>

     <h2 className='w-full  text-center py-6'>All rights reserved@jadoo.co</h2> 
     
     


    </div>
  )
}

export default App