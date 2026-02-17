import React from 'react'

const card = (props) => {
  return (
   <div className='border-1 p-5 gap-5 rounded-2xl'>
    <img className='h-50' src="https://cdn-icons-png.flaticon.com/512/219/219970.png" alt="" />
    <h2 className='text-center bg-blue-500 mt-3'>{props.name}</h2>
    <div className='flex gap-6 justify-between'>
        <p>{props.role}</p>
        <p> {props.phoneno}</p>
    </div>
   </div>
  )
}

export default card