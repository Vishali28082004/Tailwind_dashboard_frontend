import { useState } from "react"
import { CircleUser,Newspaper,Sheet,Bot,Calendar,ChevronDown,ChevronUp,ShoppingCart,LayoutDashboard,FileCheckCorner,SquareMenu,MessageCircleMore, Mail, Headset   } from 'lucide-react';
import { NavLink } from "react-router-dom";

export function Sidebar() {

    const [open, setOpen] = useState(false);

    return (

        <>
            <div className="min-h-screen w-[25%] bg-white flex flex-col px-8 py-6 border-r border-gray-400">
                <div className="text-xl font-bold text-gray-900 mb-4 flex">
                    <img src="/tailadmin.png" className="w-8 h-7 rounded-sm mr-2.5"/>
                    TailAdmin
                    </div>
                <p className="text-sm font-medium text-gray-600 my-3">MENU</p>

                <ul className="mt-4 space-y-4">

                    <li className="cursor-pointer space-y-3 space-x-1 ">
                        <div className="flex  hover:bg-blue-300 text-md items-center justify-between px-3 py-2"
                            onClick={() => setOpen(!open)}>
                                <div className="flex gap-3 items-center ">
                            <LayoutDashboard size={24} />
                            <span className="font-medium text-gray-800 text-sm">Dashboard</span>
                            </div>
                            {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </div>

                        {open && (
                            <ul className="font-medium text-gray-800 space-y-3.5 cursor-pointer px-8 text-sm">
                                <NavLink to="ecommerce" className={({isActive})=>`block px-2 py-1 rounded-md ${isActive ? "bg-blue-300" : "bg-none"}`}>E-commerce</NavLink>
                                <NavLink to="analytics" className={({isActive})=>`block px-2 py-1 rounded-md ${isActive ? "bg-blue-300" : "bg-none"}`}>Analytics</NavLink>
                                <NavLink to="marketting" className={({isActive})=>`block px-2 py-1 rounded-md ${isActive ? "bg-blue-300" : "bg-none"}`}>Marketting</NavLink>
                                <li className="hover:bg-blue-300 rounded-md px-2 py-1 ">CRM</li>
                                <div className="flex justify-between items-center hover:bg-blue-300 rounded-md px-2 py-1 ">
                                    <li className="">Stack</li>
                                    <span className="bg-green-200 text-green-600 px-2 py-1 rounded-lg text-sm">NEW</span>
                                </div>
                                       <div className="flex justify-between items-center hover:bg-blue-300 px-2 py-1 rounded-md">
                                    <li className="">SaaS</li>
                                    <span className="bg-green-200 text-green-600 px-2 py-1 rounded-lg text-sm">NEW</span>
                                </div>
                            </ul>
                        )}
                    </li>

                    <li className=" cursor-pointer  hover:bg-blue-300 rounded-md">
                        <div className="flex items-center justify-between px-3 py-2">
                            <div className="flex items-center gap-3">
                        <Bot size={24} />
                        <span className="font-medium text-gray-800 text-sm">AI Assitant</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="bg-green-200 text-green-600 px-2 py-1 rounded-lg text-sm">NEW</span>
                        <ChevronDown size={20} />
                        </div>
                        </div>
                    </li>

                    <li className=" cursor-pointer  hover:bg-blue-300 rounded-md">
                        <div className="flex items-center justify-between px-3 py-2">
                            <div className="flex items-center gap-3">
                        <ShoppingCart size={24} />
                        <span className="font-medium text-gray-800 text-sm">E-Commmerce</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="bg-green-200 text-green-600 px-2 py-1 rounded-lg text-sm">NEW</span>
                        <ChevronDown size={20} />
                        </div>
                        </div>
                    </li>

                                  <li className=" cursor-pointer  hover:bg-blue-300 rounded-md">
                        <div className="flex items-center justify-between px-3 py-2">
                            <div className="flex items-center gap-3">
                        <Calendar size={24} />
                        <span className="font-medium text-gray-800 text-sm">Calendar</span>
                        </div>
                        <ChevronDown size={20} />
                        </div>
                    </li>

                                  <li className=" cursor-pointer  hover:bg-blue-300 rounded-md">
                        <div className="flex items-center justify-between px-3 py-2">
                            <div className="flex items-center gap-3">
                        <CircleUser size={24} />
                        <span className="font-medium text-gray-800 text-sm">User Profile</span>
                        </div>
                        <ChevronDown size={20} />
                        </div>
                    </li>

                    <li className=" cursor-pointer  hover:bg-blue-300 rounded-md">
                        <div className="flex items-center justify-between px-3 py-2">
                            <div className="flex items-center gap-3">
                        <FileCheckCorner size={24} />
                        <span className="font-medium text-gray-800 text-sm">Task</span>
                        </div>
                        <ChevronDown size={20} />
                        </div>
                    </li>

                    <li className=" cursor-pointer  hover:bg-blue-300 rounded-md">
                        <div className="flex items-center justify-between px-3 py-2">
                            <div className="flex items-center gap-3">
                        <SquareMenu size={24} />
                        <span className="font-medium text-gray-800 text-sm">Forms</span>
                        </div>
                        <ChevronDown size={20} />
                        </div>
                    </li>

                    <li className=" cursor-pointer  hover:bg-blue-300 rounded-md">
                        <div className="flex items-center justify-between px-3 py-2">
                            <div className="flex items-center gap-3">
                        <Sheet size={24} />
                        <span className="font-medium text-gray-800 text-sm">Tables</span>
                        </div>
                        <ChevronDown size={20} />
                        </div>
                    </li>

                    <li className=" cursor-pointer  hover:bg-blue-300 rounded-md">
                        <div className="flex items-center justify-between px-3 py-2">
                            <div className="flex items-center gap-3">
                        <Newspaper size={24} />
                        <span className="font-medium text-gray-800 text-sm">Pages</span>
                        </div>
                        <ChevronDown size={20} />
                        </div>
                    </li>

                </ul>


                <div className="flex flex-col mt-6">
                    <p className="text-sm text-gray-600 font-medium">SUPPORT</p>
                    <ul className="mt-6 space-y-4">
                        
                    <li className=" cursor-pointer  hover:bg-blue-300 rounded-md">
                        
                            <div className="flex items-center gap-3  px-3 py-2">
                        <MessageCircleMore  size={24} />
                        <span className="font-medium text-gray-800 text-sm">Chat</span>
                        </div>
                    </li>

                    <li className=" cursor-pointer  hover:bg-blue-300 rounded-md">
                        <div className="flex items-center justify-between px-3 py-2">
                            <div className="flex items-center gap-3">
                        < Headset  size={24} />
                        <span className="font-medium text-gray-800 text-sm">Support Ticket</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="bg-green-200 text-green-600 px-2 py-1 rounded-lg text-sm">NEW</span>
                        <ChevronDown size={20} />
                        </div>
                        </div>
                    </li>

                    <li className=" cursor-pointer  hover:bg-blue-300 rounded-md">
                        <div className="flex items-center justify-between px-3 py-2">
                            <div className="flex items-center gap-3">
                        <Mail  size={24} />
                        <span className="font-medium text-gray-800 text-sm">E-mail</span>
                        </div>
                       
                        <ChevronDown size={20} />
                        </div>
                    </li>

                    </ul>
                </div>

                </div>

        </>
    )
}