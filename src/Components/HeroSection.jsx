import React from 'react'
import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-[#FAFAFA]">
      
      <div className="w-[360px] min-h-[640px] bg-[#F7F8F9] px-[24px] py-[56px] flex flex-col justify-end gap-[16px] shadow-lg rounded-xl">
        <div className="flex flex-col justify-start gap-[8px]">
          <h1 className="text-[28px] font-semibold">Welcome to PopX</h1>
          <p className="text-gray-700 text-[14px]">
            lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit
          </p>
        </div>
        <div className="flex flex-col gap-[16px]">
          <Link to={"/signup"}>
            <button className="bg-[#6C25FF] text-white py-3 rounded-lg w-full">
              Create Account
            </button>
          </Link>
          <Link to={"/login"}>
            <button className="border border-[#6C25FF] bg-[#CEBAFB] text-black py-3 rounded-lg w-full">
              Already Registered? Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HeroSection
