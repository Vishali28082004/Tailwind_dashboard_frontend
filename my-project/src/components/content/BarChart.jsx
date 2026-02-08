import sourceData from '../../utils/sourceData.json'
import { Chart as ChartJs } from 'chart.js'
import { Bar} from 'react-chartjs-2'

export function BarChart(){
    return(
        <>
                            <div className='bg-white rounded-xl p-6 shadow-sm'>
                        <div className='flex justify-between mb-4'>
                            <p className='font-bold text-gray-800'>Monthly Sales</p>
                            <img src='/three-dots.png' className='h-8 w-8' />
                        </div>
                        <div className='h-65 max-w-[900px]'>
                            <Bar
                                data={
                                    {
                                        labels: sourceData.map((data) => data.label),
                                        datasets: [
                                            {
                                                label: "Sales",
                                                data: sourceData.map((data) => data.value),
                                                backgroundColor: "#4F46E5",
                                                borderRadius: 7,
                                                barThickness: 12,

                                            },
                                        ],
                                    }
                                }
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: {
                                        legend: {
                                            display: false,
                                        },
                                        tooltip: {
                                            enabled: true,
                                        },
                                    },
                                    scales: {
                                        x: {
                                            grid: {
                                                display: false,
                                            },
                                            ticks: {
                                                color: "#6B7280",
                                                font: { size: 12 },
                                            },
                                        }, y: {
                                            beginAtZero: true,
                                            grid: {
                                                color: "#E5E7EB",
                                                drawBorder: false,
                                            },
                                            ticks: {
                                                color: "#6B7280",
                                                stepSize: 100,
                                            },
                                        },
                                    },
                                }}
                                height={300} />
                        </div>
                    </div>
        </>
    )
}