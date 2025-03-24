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
