import React from 'react'
import Left from './Left'
import Middle from './Middle'
import Right from './Right'
import { Outlet } from 'react-router-dom'

const Home = () => {
  return (
    <div className='flex justify-center mt-6'>
      <div className='flex w-[80%] justify-between mt-4'>
      <Left />
      <Outlet />
      <Right />
    </div>
    </div>
  )
}

export default Home