import { BarChart } from "../../components/content/BarChart";
import { Cards } from "../../components/content/Cards";
import { MonthlyTarget } from "../../components/content/MonthlyTarget";

export function Ecommerce(){
    return(
        <>
         <div className=' flex min-h-screen w-full'>
        <div className="flex-1 space-y-7">
        <Cards />

        <BarChart />

        </div>

        <MonthlyTarget />
        </div>
        </>
    )
}