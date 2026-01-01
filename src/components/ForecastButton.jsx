import React from 'react'
import { UilArrowLeft } from '@iconscout/react-unicons'

function ForecastButton({onClick}) {
  return (
    <div className="cursor-pointer text-white flex justify-start my-6">
      <button 
        onClick={onClick} 
        className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-6 py-3 rounded-lg hover:bg-white/30 transition-all duration-200 font-medium text-base"
      >
        <UilArrowLeft size={20} />
        Forecast
      </button>
    </div>
  )
}

export default ForecastButton