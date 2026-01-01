import React from "react";
import { UilArrowRight } from '@iconscout/react-unicons'

function FactButtons({onClick}) {
  return (
    <div className="cursor-pointer text-white flex justify-end my-6">
      <button 
        onClick={onClick} 
        className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-6 py-3 rounded-lg hover:bg-white/30 transition-all duration-200 font-medium text-base"
      >
        Fun Fact
        <UilArrowRight size={20} />
      </button>
    </div>
  )
}

export default FactButtons