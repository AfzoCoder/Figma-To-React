import React from 'react'

const Navbar = () => {
  return (
    <div
    className='sticky w-full  top-2 py-2 px-26 flex justify-between items-center z-10'
    >
      {/* Logo */}
      <div className="logo flex-1 text-5xl font-semibold font-[LogoFont] ">
  Jad<span className="text-black tracking-tighter">oo</span>
</div>

      {/* Menu items */}
      <div className="Menu flex-2">
        <ul className='flex justify-around items-center  gap-3 font-semibold text-lg'>
          <li className='cursor-pointer hover:scale-110'>Desitnations</li>
          <li className='cursor-pointer hover:scale-110'>Hotel</li>
          <li className='cursor-pointer hover:scale-110'>Flight</li>
          <li className='cursor-pointer hover:scale-110'>Booking</li>
          <li className='cursor-pointer hover:scale-110'>Login</li>

          <button className='cursor-pointer hover:scale-110 px-6 py-2 rounded-lg  border-2'>Sign Up</button>
          <select className='cursor-pointer hover:scale-110'>
            <option value="English">EN</option>
            <option value="English">EN</option>
          </select>
        </ul>
      </div>
    </div>
  )
}

export default Navbar