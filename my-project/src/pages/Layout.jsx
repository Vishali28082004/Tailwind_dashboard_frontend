import { Header } from "../components/Header"
import { Sidebar } from "../components/Sidebar"
import { Outlet } from "react-router-dom"
export function Layout(){
    return(
        <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex flex-col flex-1">
            <div className="w-[75%] fixed top-0 left-[25%] z-10">
                <Header />
            </div>

             <div className=" p-6 mt-20 flex-1 bg-gray-100 ">
                
            <Outlet />
        </div>

        </div>


        
       
        </div>
    )
}