import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-sky-900 text-yellow-300 flex justify-between items-center p-3 '>
    <div className="logo font-bold text-xl">pass/OP</div>
      <ul>

        <li className='flex justify-between items-center text-ms gap-3 font-semibold'>
            <a href="">Home</a>
            <a href="">Contact</a>
            <a className='' href="">LogOut</a>
        </li>
      </ul>
    </div>
  )
}

export default Navbar
