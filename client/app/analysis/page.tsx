"use client"
import { useState, useEffect} from 'react'
import { AgCharts, AgFinancialCharts } from 'ag-charts-react';
interface stock{
    time: string,
    closing_price: number
}


export default function stock_analysis(){
    const [closing_prices, set_closing_prices] = useState<stock[]>([])

      

    useEffect(() => {
        fetch_closing_prices()
    }, [])
    return(
        <div>
            <p>Hello World</p>
            <div>
            <div className="grid grid-cols-2">
                <p>Date</p>
                <p>Closing Price</p>
            </div>

                {closing_prices.map((stock: stock) => (
                    <div className="grid grid-cols-2" key={stock.time}>
                        <p >{stock.time}</p>
                        <p >{stock.closing_price}</p>
                    </div>
                ))}
            </div>    
        </div>
    );
}