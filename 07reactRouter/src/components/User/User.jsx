import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
  const {userid} =useParams()
  return (
    <div>
      <div className='bg-orange-500 text-black text-3xl text-center'>User</div>
    </div>
  )
}

export default User
