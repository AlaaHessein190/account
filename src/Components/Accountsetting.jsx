import React from 'react'
import { FaCamera } from 'react-icons/fa'
import { photo } from '../assets'

const Accountsetting = () => {
  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-[#FAFAFA]">
      <div className="w-[360px] min-h-[640px] bg-[#F7F8F9] p-[0px] flex flex-col shadow-lg rounded-xl overflow-hidden">

        
        <div className="w-full bg-white py-3 px-4 shadow-md">
          <h2 className="text-[18px] ">Account Settings</h2>
        </div>

        
        <div className="p-[24px] flex flex-col gap-[16px]">
          
          <div className="flex items-center gap-[16px] mt-[8px]">
            
            <div className="relative w-[70px] h-[70px]">
              <img
                src={photo}
                alt="avatar"
                className="rounded-full w-full h-full object-cover"
              />
              <div className="absolute bottom-0 right-0 bg-[#6C25FF] p-2 rounded-full flex items-center justify-center">
                <FaCamera className="text-white text-[12px]" />
              </div>
            </div>

           
            <div className="flex flex-col">
              <span className="font-semibold text-[16px]">Mary Doe</span>
              <span className="text-[14px] text-gray-600">mary@gmail.com</span>
            </div>
          </div>

          
          <div className="text-[14px] text-gray-700">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed quis
            metus at elit dictum consectetur.
          </div>
         
        </div>
        <div className="border-t border-dashed border-gray-300 my-1"></div>
          <div className="border-t border-dashed border-gray-300 mt-auto mb-8"></div>
      </div>
    </div>
  )
}

export default Accountsetting
