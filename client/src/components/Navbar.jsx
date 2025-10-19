import React from 'react'
import { useSelector } from 'react-redux'

const Navbar = () => {
  const user = useSelector((state) => state.userSlice.user)
  console.log("User in Navbar --->", user)
  return (
    <div className='bg-gray-800 text-white p-4 flex justify-between'>
     <div>Logo</div>
  
  {
    user && (
      <div className='flex items-center gap-4'>
   <p>{user.firstName}</p>

   <img src={user.photoUrl} alt="User Avatar" className='w-10 h-10 rounded-full' />
  </div>
    )
  }
  
    
    </div>
  )
}

export default Navbar