import { Link } from "react-router"
import { useNavigate } from "react-router-dom"

export function SignupPage() {
    const navigate = useNavigate();
    return (
        <>
            <div className="flex h-screen w-screen">
                <div className="bg-white w-1/2 h-screen flex flex-col pl-24 pt-6">
                    <p className=" font-semibold text-gray-500 mb-12 cursor-pointer">&lt; Back to dashboard</p>
                    <p className="font-bold text-[24px] font-sans text-gray-800">Sign Up</p>
                    <p className="font-sans text-[14px] text-gray-500 mt-2 mb-7 font-medium">Enter your email and password to sign up!</p>

                    <div className="flex flex-col w-3/5">
                        <div className="flex w-full">
                            <div className="w-1/2 bg-gray-100 rounded-[6px] cursor-pointer mr-2 flex items-center justify-items-start px-3 py-2 ">
                                <img className="h-6 w-6 mr-1.5 ml-2" src="/g-logo.jpg"></img>
                                <p className="text-[14px] font-sans font-medium text-gray-600  w-full">Sign up with Google</p>
                            </div>
                            <div className="w-1/2 bg-gray-100 rounded-[6px] cursor-pointer ml-2 flex items-center justify-items-start px-2 py-1.5">
                                <img className="h-6 w-6 mr-1.5 ml-2" src="/txlogo.jpg" />
                                <p className=" text-[14px] font-sans font-medium text-gray-600  w-full">Sign up with X</p>
                            </div>
                        </div>
                        <div className="my-4 flex items-center">
                            <div className="flex-grow border-t-2 border-gray-200"></div>
                            <span className="mx-4 text-gray-400">OR</span>
                            <div className="flex-grow border-t-2 border-gray-200"></div>

                        </div>
                        <div className="flex mb-3 w-full">
                            <div className="flex flex-col w-1/2">
                                <label className="font-sans font-medium text-[16px] text-gray-800 mb-1.5">First Name <span className="text-red-600">*</span></label>
                                <input type="text" placeholder="Enter your first name" className=" border-2 border-gray-300 p-2 rounded-[6px] font-sans text-[16px] mr-2 text-gray-700" />
                            </div>
                            <div className="flex flex-col w-1/2">
                                <label className="font-sans font-medium text-[16px] text-gray-800 ml-2 mb-1.5"> Last Name <span className="text-red-600">*</span></label>
                                <input type="text" placeholder="Enter your last name" className=" border-2 border-gray-300 p-2 rounded-[6px] font-sans text-[16px] ml-2 text-gray-700" />
                            </div>
                        </div>
                        <label className="font-sans font-medium text-[16px] text-gray-800 mb-1.5">Email <span className="text-red-600">*</span></label>
                        <input type="text" placeholder="Enter your email" className=" border-2 border-gray-300 p-2 rounded-[6px] font-sans text-[16px]  text-gray-700 mb-4" />

                        <label className="font-sans font-medium text-[16px] text-gray-800 mb-1.5">Password <span className="text-red-600">*</span></label>
                        <input type="password" placeholder="Enter your password" className=" border-2 border-gray-300 p-2 rounded-[6px] font-sans text-[16px]  text-gray-700 mb-5" />

                        <div className="mb-4">
                            <label className="font-sans text-[14px] text-gray-700"><input type="checkbox" /> By creating an account means you agree to the <span className="font-medium text-gray-800">Terms and Conditions,</span> and our <span className="font-medium text-gray-800"> Privacy Policy </span></label>
                        </div>
                        <div className="mb-5">
                            <button className="bg-blue-600 font-medium text-white w-full text-center py-2 rounded-[6px] cursor-pointer text-[14px]"
                            onClick={()=> navigate("/dashboard")}>Sign Up</button>
                        </div>
                    </div>
                    <p className="font-sans text-gray-700 text-[14px]">Already Have an Account? <Link to="/signin" className="text-blue-700 cursor-pointer">Sign In</Link></p>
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