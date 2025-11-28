import React from 'react'

const Spinner = () => {
  // Use a circular element and the animate-spin utility
  return (
    <div className='flex justify-center items-center'>
      <div 
        className='
          w-16 
          h-16 
          rounded-full 
          border-4 
          border-t-4 
          border-sky-500 
          border-gray-200 
          animate-spin
        '
      >
        {/* No content needed here */}
      </div>
    </div>
  )
}

export default Spinner