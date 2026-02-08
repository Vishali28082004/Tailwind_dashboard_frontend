import { Link } from 'react-router'

export function Forgot() {
    return (
        <>
            <div className="flex h-screen w-screen">
                <div className="bg-white w-1/2 h-screen flex flex-col pl-24 pt-6">
                <div className='w-lg'>
                <p className=" font-semibold text-gray-500 mb-12 cursor-pointer">&lt; Back to dashboard</p>
                <p className='text-[24px] font-bold text-gray-800 mt-16 mb-1'>Forgot Your Password?</p>
                <p className='text-[16px] text-gray-700 mb-8'>Enter the email addres linked to your account, and we'll send you a link to reset your password</p>
                </div>
                <div className='flex flex-col w-lg'>
                    <label className='font-sans font-medium text-[16px] text-gray-800 mb-1.5'>Email <span className='text-red-600'>*</span></label>
                    <input type='text' placeholder='Enter your email' className='border-2 border-gray-300 p-2 rounded-[6px] font-sans text-[16px] mr-2 text-gray-700' />

                    <button className='bg-blue-600 font-medium text-white w-full text-center py-2 rounded-[6px] cursor-pointer text-[14px] my-4'>Send Reset Link</button>
                </div>
                <p className='font-sans text-gray-700 text-[14px] mt-3'>Wait,I remember my password...<Link to ="/signin" className='text-blue-500 cursor-pointer' >Click Here</Link></p>
                </div>

                <div className="bg-blue-950 w-1/2 h-screen flex flex-col justify-center items-center">
                    <div className="w-90">
                        <p className="text-[46px] text-white font-medium text-center mb-2 font-sans">TailAdmin</p>
                        <p className="text-[16px] text-gray-500 text-center">Free and Open-Source Tailwind CSS Admin Dashboard Template</p>
                    </div>
                </div>

            </div>
        </>
    )
}

import React from 'react'


