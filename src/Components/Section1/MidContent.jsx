import React from 'react'
import Lefttext from './Lefttext'
import ImageContainer from './ImageContainer'

const MidContent = (props) => {
  return (
    <div className='pb-16 pt-6 flex gap-10 items-center px-18 h-[90vh]'>
      <Lefttext/>
      <ImageContainer users={props.users}/>
    </div>
  )
}

export default MidContent
