import React from 'react'
import Navbar from './Navbar'
import MidContent from './MidContent'

const Section1 = (props) => {
  return (
    <div className='h-screen w-full'>
        <Navbar/>
        <MidContent users={props.users}/>
    </div>
  )
}

export default Section1
