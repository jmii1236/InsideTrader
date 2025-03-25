<<<<<<< HEAD
"use client"
import { useState, useEffect} from 'react'
import { closing_prices, get_closing_prices, get_opening_prices, 
    opening_prices, high_prices, low_prices, volume,
    get_high_prices, get_low_prices, get_volume, graph_info, get_data} from '@/app/utils/technical_analysis/utils';


export default function stock_analysis(){
    const [closing_prices, set_closing_prices] = useState<closing_prices[]>([])
    const [opening_prices, set_opening_prices] = useState<opening_prices[]>([])
    const [high_prices, set_high_prices] = useState<high_prices[]>([])
    const [low_prices, set_low_prices] = useState<low_prices[]>([])
    const [volume, set_volume] = useState<volume[]>([])
    const [ticker, set_ticker] = useState<string>("")
    const [data, set_data ] = useState<graph_info[]>([]);
    
    
    useEffect(() => {
        //!Testing needs to modify
        const fetchData = async() =>{
            const closing = get_closing_prices("PLTR")
            set_closing_prices(await get_closing_prices("PLTR"))
            set_opening_prices(await get_opening_prices("PLTR"))
            set_low_prices(await get_low_prices("PLTR"))
            set_high_prices(await get_high_prices("PLTR"))
            set_volume(await get_volume("PLTR"))
        }
        fetchData()
        // make sure to catch any error
        .catch(console.error);

        
  
    }, [])
    return(
        <div className='overflow-x-auto p-4 max-w-full'>
            <table className='w-full border-collapse border-border-white text-white'>
            
            <tbody className='bg-black'>        
                    <tr>
                        <td className='border border-white px-4 py-2 text-left'>#</td>
                        <td className='border border-white px-4 py-2 text-left'>Date</td>
                        <td className='border border-white px-4 py-2 text-left'>Closing Prices</td>
                        <td className='border border-white px-4 py-2 text-left'> Opening Prices</td>
                        <td className='border border-white px-4 py-2 text-left'>High</td>
                        <td className='border border-white px-4 py-2 text-left'>Low</td>
                        <td className='border border-white px-4 py-2 text-left'>Volume</td>
                    </tr>
                {closing_prices.map((closing: closing_prices, index: number) => (
                    <tr className="bg-black text-white" key={closing.time.toString()}>
                        <td className='border border-white px-4 py-2'>{index + 1}</td>
                        <td className='border border-white px-4 py-2'>{new Date(closing.time).toLocaleDateString()}</td>
                        <td className='border border-white px-4 py-2'>{closing.closing_price.toFixed(2)}</td>
                        <td className='border border-white px-4 py-2'>{opening_prices[index]?.opening_price.toFixed(2)}</td>
                        <td className='border border-white px-4 py-2'>{high_prices[index]?.high_price.toFixed(2)}</td>
                        <td className='border border-white px-4 py-2'>{low_prices[index]?.low_price.toFixed(2)}</td>
                        <td className='border border-white px-4 py-2'>{volume[index]?.volume.toLocaleString()}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
=======
"use client"
import { useState, useEffect } from 'react'
import { AgCharts, AgFinancialCharts } from 'ag-charts-react';
import {
    closing_prices, get_closing_prices, get_opening_prices,
    opening_prices, high_prices, low_prices, volume,
    get_high_prices, get_low_prices, get_volume
} from '@/app/utils/technical_analysis/utils';


interface graph_info {
    date: Date,
    open: number,
    high: number,
    low: number,
    close: number,
    volume: number,
}

export default function stock_analysis() {
    const [closing_prices, set_closing_prices] = useState<closing_prices[]>([])
    const [opening_prices, set_opening_prices] = useState<opening_prices[]>([])
    const [high_prices, set_high_prices] = useState<high_prices[]>([])
    const [low_prices, set_low_prices] = useState<low_prices[]>([])
    const [volume, set_volume] = useState<volume[]>([])
    const [ticker, set_ticker] = useState<string>("")
    const [data, set_data] = useState<graph_info[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const [options, setOptions] = useState({
        data: data,
    });

    async function getData() {
        const data: graph_info[] = []
        for (let i = 0; i < closing_prices.length; i++) {
            data.push({
                date: await closing_prices[i].time,
                open: await opening_prices[i].opening_price,
                high: await high_prices[i].high_price,
                low: await low_prices[i].low_price,
                close: await closing_prices[i].closing_price,
                volume: await volume[i].volume
            })
        }
        set_data(data)
    }


    useEffect(() => {
        //!Testing needs to modify
        const fetchData = async () => {
            const closing = get_closing_prices("PLTR")
            set_closing_prices(await get_closing_prices("PLTR"))
            set_opening_prices(await get_opening_prices("PLTR"))
            set_low_prices(await get_low_prices("PLTR"))
            set_high_prices(await get_high_prices("PLTR"))
            set_volume(await get_volume("PLTR"))

        }
        fetchData()
            // make sure to catch any error
            .catch(console.error);


        getData()
            .catch(console.error)

        setOptions({
            data: data
        })

        setTimeout(() => {
            setIsLoaded(true);
        }, 300);

        console.log(data)


    }, [])
    return (
        <div className='overflow-x-auto p-4 max-w-full rounded-xl'>
            <div className={`p-6 bg-black text-white transition-all duration-500 ease-in-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="mb-8 w-1/3">
                    <h1 className="text-4xl font-bold text-yellow-400 mb-2">PLTR </h1>
                    <div className="p-6 rounded-2xl border-2 border-gray-700 text-yellow-400 hover:bg-gray-900">
                        <span className="text-5xl font-extrabold">10.00</span>
                        <span className="text-2xl ml-2">+4%</span>
                    </div>
                </div>
            </div>
            <div className="flex gap-8">
                <div className={`w-3/5 border-2 border-gray-700 p-4 rounded-2xl shadow-lg transition-all duration-500 ease-in-out delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <table className="w-full table-auto rounded-lg overflow-hidden">
                        <thead>
                            <tr className="border-2 border-gray-700 text-white">
                                <td className='border-2 border-gray-700 p-4 text-left hover:bg-gray-900'>#</td>
                                <td className='border-2 border-gray-700 p-4 text-left hover:bg-gray-900'>Date</td>
                                <td className='border-2 border-gray-700 p-4 text-left hover:bg-gray-900'>Closing Prices</td>
                                <td className='border-2 border-gray-700 p-4 text-left hover:bg-gray-900'> Opening Prices</td>
                                <td className='border-2 border-gray-700 p-4 text-left hover:bg-gray-900'>High</td>
                                <td className='border-2 border-gray-700 p-4 text-left hover:bg-gray-900'>Low</td>
                                <td className='border-2 border-gray-700 p-4 text-left hover:bg-gray-900'>Volume</td>
                            </tr>
                        </thead>
                        <tbody>
                        {closing_prices.map((closing: closing_prices, index: number) => (
                                <tr 
                                    className={`hover:bg-gray-900 transition-opacity duration-300 ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`} 
                                    style={{ transitionDelay: `${300 + (index * 50)}ms` }}
                                    key={closing.time.toString()}
                                >
                                    <td className='border-2 border-gray-700 px-4 py-2'>{index + 1}</td>
                                    <td className='border-2 border-gray-700 px-4 py-2'>{new Date(closing.time).toLocaleDateString()}</td>
                                    <td className='border-2 border-gray-700 px-4 py-2'>{closing.closing_price.toFixed(2)}</td>
                                    <td className='border-2 border-gray-700 px-4 py-2'>{opening_prices[index]?.opening_price.toFixed(2)}</td>
                                    <td className='border-2 border-gray-700 px-4 py-2'>{high_prices[index]?.high_price.toFixed(2)}</td>
                                    <td className='border-2 border-gray-700 px-4 py-2'>{low_prices[index]?.low_price.toFixed(2)}</td>
                                    <td className='border-2 border-gray-700 px-4 py-2'>{volume[index]?.volume.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className={`w-2/5 bg-gray-900 p-4 rounded-2xl shadow-lg transition-all duration-500 ease-in-out delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <AgFinancialCharts options={{ data: data }} />
                </div>
            </div>
        </div>
    );
}
>>>>>>> refs/remotes/origin/main
