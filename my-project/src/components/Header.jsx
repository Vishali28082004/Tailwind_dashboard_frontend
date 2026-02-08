import { TextAlignStart, Search, ScanQrCode, Moon, Bell, ChevronDown } from 'lucide-react';

export function Header() {
    return (
        <>
            <div className='flex w-full h-20 bg-white items-center justify-between border-b border-gray-400 px-4 py-1.5'>
                {/* left section */}
                <div className='flex gap-4 items-center'>
                    <div className='bg-white px-2 py-1.5 rounded-md cursor-pointer border border-gray-300'>
                        <TextAlignStart size={20} color='gray' />
                    </div>
                    <div className='border-gray-400 border flex justify-between  px-3 py-1.5 rounded-lg'>
                        <div className='flex gap-2 items-center w-[350px]'>
                            <Search size={20} color='gray' />
                            <input type='text' placeholder='Search ot type command...' className='outline-none bg-transparent flex-1 text-sm text-gray-700 ' />
                        </div>

                        <div className='bg-gray-200 px-2.5 py-1 rounded-lg'>
                            <ScanQrCode size={20} color='gray' />
                        </div>
                    </div>
                </div>

                {/* right section */}
                <div className='flex justify-between items-center gap-4'>
                    <div className='bg-white border-gray-400 border p-2 rounded-full'>
                        <Moon size={20} color='gray'/>
                    </div>

                        <div className='bg-white border-gray-400 border p-2 rounded-full relative'>
                        <Bell size={20} color='gray'/>
                        <div className='bg-red-500 p-1 rounded-full absolute top-0 right-1'></div>
                    </div>

                    <div className='flex items-center justify-between gap-3'>
                        <div className='  h-8 w-8'>
                            <img src='/profile.jpg' className='w-full h-full rounded-full' />
                        </div>
                        <p className='text-md font-medium text-gray-700'>Musharaf</p>
                        <ChevronDown size={18} color='gray' />
                    </div>
                </div>
            </div>
        </>
    )
}