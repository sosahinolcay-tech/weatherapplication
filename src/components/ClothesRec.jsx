import React from 'react'
import { UilTshirt } from '@iconscout/react-unicons'

/* This is the function to display clothing reccomendation on the fun fact page */
function ClothesRec({message}) {
  return (
    <div className="my-8">
      <div className="flex items-center justify-center py-4 mb-6">
        <UilTshirt size={28} className="text-white mr-2" />
        <p className="text-white text-3xl font-bold tracking-wide">Clothing Recommendation</p>
      </div>

      <div className="flex flex-row items-center justify-center text-white py-6 px-6 bg-white/10 backdrop-blur-md rounded-xl">
        <div className="flex flex-col space-y-2">
          <div className="flex font-light text-base leading-relaxed items-center justify-center text-center">
            {message}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClothesRec