"use client"
import { useState, useEffect, useRef} from 'react'
import { closing_prices, get_closing_prices, get_opening_prices, 
    opening_prices, high_prices, low_prices, volume,
    get_high_prices, get_low_prices, get_volume, graph_info} from '@/app/utils/technical_analysis/utils';
import { AreaSeries, createChart, ColorType} from "lightweight-charts";
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export const ChartComponent = props=> {
    const {
        data,
        colors: {
            backgroundColor = 'black',
            lineColor= '#2962FF',
            textColor = 'white',
            areaTopColor = '#2962FF',
            areaBottomColor = 'rgba(41, 98, 255, 0.28)',
        } = {},
    } = props;

    const chartContainerRef = useRef(data);
    useEffect(
        ()=>{
            const handleResize = () =>{
                chart.applyOptions({width: chartContainerRef.current.clientWidth})
            }
            const chart = createChart(chartContainerRef.current,{
                layout: {
                    background: {
                        type: ColorType.Solid,
                        color: backgroundColor
                    },
                    textColor,
                },
                width: chartContainerRef.current.clientWidth,
                height: 300
            });
            chart.timeScale().fitContent();
            const newSeries = chart.addSeries(AreaSeries, {lineColor, topColor: areaTopColor, bottomColor: areaBottomColor});
            
            newSeries.setData(data);

            window.addEventListener('resize', handleResize);

            return () =>{
                window.removeEventListener('resize',handleResize);
    
                chart.remove();
            };
        },
        [data, backgroundColor, textColor, lineColor, areaTopColor, areaBottomColor]
    )
    

    return (
        <div ref={chartContainerRef}/>
    );
};



export default function stock_analysis(props : any) {


    const [closing_prices, set_closing_prices] = useState<closing_prices[]>([])
    const [opening_prices, set_opening_prices] = useState<opening_prices[]>([])
    const [high_prices, set_high_prices] = useState<high_prices[]>([])
    const [low_prices, set_low_prices] = useState<low_prices[]>([])
    const [volume, set_volume] = useState<volume[]>([])
    const [ticker, set_ticker] = useState<string>("")
    const [input, set_input] = useState<string>("");
    const [data, set_data] = useState<{time:string,value:number}[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const [options, setOptions] = useState({
        data: data,
    });

    // change
    // const set_new_ticker = (event) =>  {
    //     event.preventDefault();
    //     set_ticker(input);
    // };

    const set_new_ticker = async (event) => {
        event.preventDefault();
        const newTicker = input;
        set_ticker(newTicker);
    
        const user_id = localStorage.getItem("user_id");
        const access_token = localStorage.getItem("access_token");

        if (!user_id || !access_token) return;
        
        // Insert the new ticker
        try {
            const response = await fetch("http://localhost:8000/add_ticker", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${access_token}`
                },
                body: JSON.stringify({
                    ticker: newTicker,
                    user_id
                })
            });
            if (response.ok) {
                alert('Ticker added successfully');
            } else {
                const data = await response.json();
                alert('Error adding ticker');
                console.log("Error response:", data);
                console.log("HHHHH")

            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error adding ticker');
            console.log("PPPPP")

        }
    
        set_input("");  // Clear input after submission
    };
    
    // end chang
    const change_ticker = (event) => {
        
        set_input(event)
    }
    useEffect(() => {
            const fetchData = async () =>{
            if (!ticker) return;
            setIsLoaded(false); 
                // fetches the data in parallel
            const [closing, opening, high, low, vol] = await Promise.all([
                get_closing_prices(ticker   ),
                get_opening_prices(ticker),
                get_low_prices(ticker),
                get_high_prices(ticker),
                get_volume(ticker)
            ]);

            set_closing_prices(closing);
            set_opening_prices(opening);
            set_high_prices(high);
            set_low_prices(low);
            set_volume(vol);

            const chart_data = closing.map(price => ({
                time: new Date(price.time).toISOString().split('T')[0],
                value: price.value
            }));
            set_data(chart_data)
            setIsLoaded(true);
            console.log(chart_data)
        }
        fetchData();

        console.log(data)

    }, [ticker])
    return (
        <div className='overflow-x-auto p-4 max-w-full rounded-xl flex-'>
            <form onSubmit={set_new_ticker}>
                <Input type='text' placeholder='Enter Ticker Name' value={input} onChange={(e) => change_ticker(e.target.value)}></Input>
            </form> 
            <div className={`p-6 bg-black text-white transition-all duration-500 ease-in-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="mb-8 w-1/3">
                    <h1 className="text-4xl font-bold text-blue-400 mb-2">{ticker}</h1>
                    <div className="p-6 rounded-2xl border-2 border-gray-700 text-blue-400 hover:bg-gray-900">
                        <span className="text-5xl font-extrabold">{data[data.length - 1]?.value.toFixed(2)}</span>
                        <span className="text-2xl ml-2">{((data[data.length - 1]?.value - data[data.length - 2]?.value)/ data[data.length - 2]?.value * 100).toFixed(2)} %</span>
                    </div>
                </div>
            </div>
            <div className="flex gap-8">
                <div className={`h-screen overflow-y-scroll w-3/5 border-2 border-gray-700 p-4 rounded-2xl shadow-lg transition-all duration-500 ease-in-out delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <table className=" w-full table-auto rounded-lg overflow-hidden">
                        <thead>
                            <tr className="border-2 border-gray-700 text-white">
                                <td className='border-2 border-gray-700 p-4 text-left hover:bg-gray-900'>Date</td>
                                <td className='border-2 border-gray-700 p-4 text-left hover:bg-gray-900'>Closing Prices</td>
                                <td className='border-2 border-gray-700 p-4 text-left hover:bg-gray-900'> Opening Prices</td>
                                <td className='border-2 border-gray-700 p-4 text-left hover:bg-gray-900'>High</td>
                                <td className='border-2 border-gray-700 p-4 text-left hover:bg-gray-900'>Low</td>
                                <td className='border-2 border-gray-700 p-4 text-left hover:bg-gray-900'>Volume</td>
                            </tr>
                        </thead>
                        <tbody>
                        {closing_prices.slice(0).reverse().map((closing: closing_prices, index: number) => (
                                <tr 
                                    className={`hover:bg-gray-900 transition-opacity duration-300 ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`} 
                                    style={{ transitionDelay: `${300 + (index * 50)}ms` }}
                                    key={closing.time.toString()}>
                                    <td className='border-2 border-gray-700 px-4 py-2'>{new Date(closing.time).toLocaleDateString()}</td>
                                    <td className='border-2 border-gray-700 px-4 py-2'>{closing.value.toFixed(2)}</td>
                                    <td className='border-2 border-gray-700 px-4 py-2'>{opening_prices[closing_prices.length - index - 1]?.value.toFixed(2)}</td>
                                    <td className='border-2 border-gray-700 px-4 py-2'>{high_prices[closing_prices.length - index - 1]?.value.toFixed(2)}</td>
                                    <td className='border-2 border-gray-700 px-4 py-2'>{low_prices[closing_prices.length - index - 1]?.value.toFixed(2)}</td>
                                    <td className='border-2 border-gray-700 px-4 py-2'>{volume[closing_prices.length - index - 1]?.volume.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className={`w-full bg-gray-900 p-4 rounded-2xl shadow-lg transition-all duration-500 ease-in-out delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <ChartComponent className=""{...props} data={data}></ChartComponent>
                </div>
            </div>
        </div>
    );
}
