import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Accountsignup = () => {
const navigate = useNavigate()
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [company, setCompany] = useState("")

  const [errors, setErrors] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: ""
  })

  const handleSubmit = (e) => {
    e.preventDefault()

    let newErrors = {}

    if (!fullName.trim()) {
      newErrors.fullName = "Full Name is required"
    }
    if (!phone.trim()) {
      newErrors.phone = "Phone Number is required"
    }
    if (!email.trim()) {
      newErrors.email = "Email is required"
    }
    if (!password.trim()) {
      newErrors.password = "Password is required"
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
  navigate("/setting")   
}
  }

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-[#FAFAFA]">
      <div className="w-[360px] min-h-[640px] bg-[#F7F8F9] px-[24px] py-[32px] flex flex-col gap-[10px] shadow-lg rounded-xl relative">

        <h2 className="text-[24px] font-semibold mb-[5px]">
          Create your <br /> PopX account
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-[10px] pb-[80px]">

          <fieldset className="border border-gray-400 rounded-lg px-2 py-1">
            <legend className="text-[12px] px-1 text-[#6C25FF]">Full Name <span className="text-red-500">*</span></legend>
            <input
              type="text"
              placeholder="Mary Doe"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="outline-none w-full placeholder-black bg-[#F7F8F9]"
            />
          </fieldset>
          {errors.fullName && <p className="text-red-500 text-[12px]">{errors.fullName}</p>}

          <fieldset className="border border-gray-400 rounded-lg px-2 py-1">
            <legend className="text-[12px] px-1 text-[#6C25FF]">Phone Number <span className="text-red-500">*</span></legend>
            <input
              type="text"
              placeholder="Mary Doe"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="outline-none w-full placeholder-black bg-[#F7F8F9]"
            />
          </fieldset>
          {errors.phone && <p className="text-red-500 text-[12px]">{errors.phone}</p>}

          <fieldset className="border border-gray-400 rounded-lg px-2 py-1">
            <legend className="text-[12px] px-1 text-[#6C25FF]">Email Address <span className="text-red-500">*</span></legend>
            <input
              type="email"
              placeholder="Mary Doe"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="outline-none w-full placeholder-black bg-[#F7F8F9]"
            />
          </fieldset>
          {errors.email && <p className="text-red-500 text-[12px]">{errors.email}</p>}

          <fieldset className="border border-gray-400 rounded-lg px-2 py-1">
            <legend className="text-[12px] px-1 text-[#6C25FF]">Password <span className="text-red-500">*</span></legend>
            <input
              type="password"
              placeholder="Mary Doe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="outline-none w-full placeholder-black bg-[#F7F8F9]"
            />
          </fieldset>
          {errors.password && <p className="text-red-500 text-[12px]">{errors.password}</p>}

          <fieldset className="border border-gray-400 rounded-lg px-2 py-1">
            <legend className="text-[12px] px-1 text-[#6C25FF]">Company Name</legend>
            <input
              type="text"
              placeholder="Mary Doe"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="outline-none w-full placeholder-black bg-[#F7F8F9]"
            />
          </fieldset>

          <div className="flex flex-col gap-[8px] mt-[4px]">
            <span className="text-[14px]">Are you an Agency?<span className="text-red-500">*</span></span>
            <div className="flex gap-[16px]">
              <label className="flex items-center gap-[4px] text-[14px]">
                <input type="radio" name="agency" value="yes" className="w-4 h-4" />
                Yes
              </label>
              <label className="flex items-center gap-[4px] text-[14px]">
                <input type="radio" name="agency" value="no" className="w-4 h-4" />
                No
              </label>
            </div>
                 <button
        type="submit"
  className="bg-[#6C25FF] text-white py-3 rounded-lg w-[90%] mx-auto absolute bottom-5 left-0 right-0 flex justify-center"
>
  Create Account
</button>

          </div>
        </form>

        


   

      </div>
    </div>
  )
}

export default Accountsignup
