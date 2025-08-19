import React from 'react'
import { Link } from 'react-router-dom'

const Accountlogin = () => {
  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-[#FAFAFA]">

      <div className="w-[360px] min-h-[640px] bg-[#F7F8F9] px-[24px] py-[32px] flex flex-col gap-[12px] shadow-lg rounded-xl">

        
        <div className="mb-2">
          <h2 className="text-[24px] font-semibold leading-[28px] mb-3">
            Signin to your <br /> PopX account
          </h2>
          <p className="text-[14px] text-gray-500">
            Lorem ipsum dolor sit amet,<br />
            consectetur adipiscing elit,
          </p>
        </div>

        <form className="flex flex-col gap-[12px]">

       
          <fieldset className="border border-gray-400 rounded-lg px-2 py-1">
            <legend className="text-[12px] px-1 text-[#6C25FF]">Email Address <span className="text-red-500">*</span></legend>
            <input
              type="email"
              placeholder="Enter email address"
              className="outline-none w-full placeholder-black bg-[#F7F8F9]"
            />
          </fieldset>

          
          <fieldset className="border border-gray-400 rounded-lg px-2 py-1">
            <legend className="text-[12px] px-1 text-[#6C25FF]">Password <span className="text-red-500">*</span></legend>
            <input
              type="password"
              placeholder="Enter password"
              className="outline-none w-full placeholder-black bg-[#F7F8F9]"
            />
          </fieldset>

          
          <Link to="/setting">
          <button
            type="submit"
            className="bg-[#CBCBCB] text-white py-2 rounded-lg w-full mt-2"
          >
            Login
          </button>
          </Link>

        </form>

      </div>

    </div>
  )
}

export default Accountlogin
