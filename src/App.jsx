import React from 'react'
import Home from './Components/Home'
import Services from './Components/Services'
import TopSelling from './Components/topSelling'
import ThreeSteps from './Components/ThreeSteps'
import AboutUs from './Components/AboutUs'
import Email from './Components/Email'
import Footer from './Components/Footer'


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