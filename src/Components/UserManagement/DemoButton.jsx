import React from 'react'

const DemoButton = ({name}) => {

  return (
    <div>
       <button className="text-md cursor border border-black-200 p-2 sm:text-blue-500 md:text-pink-500 xl:text-yellow-600 font-normal"> {name}</button>
       <ul className='flex items-center justify-center flex-col'>
        <li className='hover:text-blue-500 text-yellow-400'>cofee
        </li>
        <li>Tea</li>
        <li>Milk</li>
       </ul>
    </div>
  )
}

export default DemoButton;
