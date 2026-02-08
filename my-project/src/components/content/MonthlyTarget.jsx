import { ArrowUp, ArrowDown } from 'lucide-react'
import { Chart as ChartJs } from "chart.js/auto"
import { Bar,Doughnut } from 'react-chartjs-2'

export function MonthlyTarget(){

const targetValue = 75.55;

const targetData = {
  datasets: [
    {
      data: [targetValue, 100 - targetValue],
      backgroundColor: ["#4F46E5", "#E5E7EB"],
      borderWidth: 0,
      cutout: "80%",
    },
  ],
};

const targetOptions = {
  plugins: {
    legend: { display: false },
    tooltip: { enabled: false },
  },
};


    return(
        <>
                        <div className='bg-gray-100 rounded-2xl shadow-lg  ml-8'>
                    <div className='bg-white p-9'>

                        <div className='flex justify-between'>
                            <p className='text-xl text-gray-900 font-bold'>Monthly Target</p>
                            <img src='/three-dots.png' className='h-8 w-8' />
                        </div>
                        <p className='text-gray-700 mb-6'>Target you've set for each month</p>

                        <div className='flex flex-col justify-center items-center relative mb-6'>
                            <div className='w-52 h-52'>
                                <Doughnut data={targetData} options={targetOptions} />
                            </div>

                        <div className='absolute'>
                             <p className='font-bold text-2xl text-gray-800 text-center'>75.55%</p>
                             <p className='bg-green-100 text-green-600 rounded-lg text-center px-1 py-0.5 font-bold'>+10%</p>
                        </div>
                        </div>

                         <p className='font-medium text-gray-600 text-center'>You earn $3287 today, it's higher than last month. Keep up your good work!</p>

                    </div>

                    <div className=' flex justify-between rounded-lg p-8'>
                        <div className='flex flex-col'>
                            <p className='font-medium text-gray-600'>Target</p>
                                        <div className='flex items-center'>
                            <p className='text-gray-800 font-bold'>$20K </p>
                            <ArrowDown size={16} color='red'/>
                            </div>
                        </div>

                            <div className='flex flex-col'>
                            <p className='font-medium text-gray-600'>Revenue</p>
                            <div className='flex items-center'>
                            <p className='text-gray-800 font-bold'>$20K </p>
                            <ArrowUp size={16} color='green'/>
                            </div>
                        </div>

                                             <div className='flex flex-col'>
                            <p className='font-medium text-gray-600'>Today</p>
                                        <div className='flex items-center'>
                            <p className='text-gray-800 font-bold'>$20K </p>
                            <ArrowUp size={16} color='green'/>
                            </div>
                        </div>

                    </div>


                </div>

        </>
    )
}