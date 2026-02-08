import { ArrowUp, ArrowDown } from "lucide-react"

export function Cards(){
    return(
        <>
                            <div className='grid grid-cols-2 gap-8'>

                        <div className='bg-white rounded-xl shadow-md p-3'>
                            <div className='bg-gray-200 h-10 w-10 rounded-xl'>
                                <img src='/users-2-icon.png' className='px-2.5 py-2' />
                            </div>
                            <p className='font-medium text-gray-600 mt-3'>Customers</p>
                            <div className='flex justify-between mt-3'>
                                <p className='text-2xl font-bold'>3,782</p>
                                <span className='flex items-center bg-green-200 text-green-600 px-1.5 py-1 rounded-md font-medium'><ArrowUp size={16} />11.01%</span>
                            </div>
                        </div>

                        <div className='bg-white rounded-xl shadow-md p-3'>
                            <div className='bg-gray-200 h-10 w-10 rounded-xl'>
                                <img src='/cube.webp' className='px-1.5 py-1' />
                            </div>
                            <p className='font-medium text-gray-600 mt-3'>Orders</p>
                            <div className='flex justify-between mt-3'>
                                <p className='text-2xl font-bold'>5,359</p>
                                <span className='flex items-center bg-red-200 text-red-600 px-1.5 py-1 rounded-md font-medium'><ArrowDown size={16} />9.05%</span>
                            </div>
                        </div>

                    </div>
        </>
    )
}