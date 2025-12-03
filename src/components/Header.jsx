import React, { useContext } from 'react'
import { assets } from '../assets/assetes'
import { Appcontent } from '../context/Appcontexr'

const Header = () => {
    const {userData} = useContext(Appcontent)
  return (
    <div className='flex items-center flex-col text-center text-gray-100 mt-20 px-4'>
      <img src={assets.header_img} alt="" className='w-36 h-36 rounded-full mb-6' />

      <h1 className='flex items-center gap-2 text-gray-600 text-xl sm:text-3xl font-medium mb-2'>
      Hey {userData?.name || "Developer"}

        <img className='w-8 aspect-square' src={assets.hand_wave} alt="" />
      </h1>

      <h2 className='text-3xl sm:text-5xl text-gray-900 font-semibold mb-4'>
        Welcome to our app
      </h2>

      <p className='mb-8 text-gray-700 max-w-md'>
        Let's start with a quick product tour and we will have you up and running in no time!
      </p>

      <button className='border border-gray-500 text-gray-700 cursor-pointer px-8 py-2.5 hover:bg-gray-100 transition-all rounded-full'>
        Get Started
      </button>
    </div>
  )
}

export default Header
