"use client"
import { useState, useEffect} from 'react'
import { AgCharts, AgFinancialCharts } from 'ag-charts-react';

interface stock{
    time: string,
    closing_price: number
}


export default function stock_analysis(){
    const [closing_prices, set_closing_prices] = useState<stock[]>([])

    const fetch_closing_prices = async() => {
        const response = await fetch('http://0.0.0.0:8000/get_closing_prices')
        const closing_prices_data = await response.json()
    
        
        if (closing_prices_data != null){
            const times_list = closing_prices_data.time
            const closing_prices_list = closing_prices_data.closing_price

            const stocks = []
            for (let i = 0; i < times_list.length; ++i){
                stocks.push({
                    time: times_list[i],
                    closing_price: closing_prices_list[i]
                })
            }
            console.log("Data retrieved")
            set_closing_prices(stocks)
        }
    }

    useEffect(() => {
        fetch_closing_prices()
    }, [])
    return(
        <div className='overflow-x-auto p-4 max-w-full'>
            <table className='w-full border-collapse border-border-white text-white'>
            <tbody className='bg-black'>        
                    <th>
                        <td className='border border-white px-4 py-2 text-left'>Date</td>
                        <td className='border border-white px-4 py-2 text-left'>Closing Prices</td>
                    </th>
                {closing_prices.map((stock: stock) => (
                    <tr className="bg-black text-white" key={stock.time}>
                        <td className='border border-white px-4 py-2'>{stock.time}</td>
                        <td className='border border-white px-4 py-2'>{stock.closing_price}</td>
                    </tr>
                ))}
                </tbody>
            </table>

        </div>
        // <div className='overflow-x-auto p-4'>
        //     <div>
        //     <div className="grid grid-cols-2">
        //         <p>Date</p>
        //         <p>Closing Price</p>
        //     </div>
        //         {closing_prices.map((stock: stock) => (
        //             <div className="grid grid-cols-2" key={stock.time}>
        //                 <p >{stock.time}</p>
        //                 <p >{stock.closing_price}</p>
        //             </div>
        //         ))}
        //     </div>    
        // </div>
    );
}