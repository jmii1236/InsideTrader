
export interface closing_prices{
    time: string,
    value: number
}

export interface opening_prices{
    time: string,
    value: number
}

export interface high_prices{
    time: string,
    value: number
}

export interface low_prices{
    time: string,
    value: number
}

export interface volume{
    time: string,
    volume: number
}

export interface graph_info{
    time: string,
    open: number,
    high: number,
    low: number,
    close: number,
    volume: number,
}


export async function get_closing_prices(ticker: string){
    const closing_prices: closing_prices[] = []
    const response = await fetch(`http://localhost:8000/get_closing_prices/${ticker}`)
    const closing_prices_data = await response.json()
    console.log(closing_prices_data)
    console.log(closing_prices_data)
    if (closing_prices_data.times != null){
        const times_list = closing_prices_data.times
        const closing_prices_list = closing_prices_data.closing_prices

        for (let i = 0; i < times_list.length; ++i){
            closing_prices.push({
                time: times_list[i],
                value: closing_prices_list[i]
            })
        }
        
    }
    return closing_prices;
}

export async function get_opening_prices(ticker: string){
    const opening_prices: opening_prices[] = []

    const response = await fetch(`http://localhost:8000/get_opening_prices/${ticker}`)
    const opening_prices_data = await response.json()

    if(opening_prices_data != null){
        const times_list = opening_prices_data.times
        const prices_list = opening_prices_data.opening_prices

        for(let i = 0; i < times_list.length; ++i){
            opening_prices.push({
                time: times_list[i],
                value: prices_list[i]
            })
        }
    }
    return opening_prices
}

export async function get_high_prices(ticker: string){
    const high_prices: high_prices[] = []

    const response = await fetch(`http://localhost:8000/get_high_prices/${ticker}`)
    const high_prices_data = await response.json()

    if(high_prices_data != null){
        const times_list = high_prices_data.times
        const prices_list = high_prices_data.high_prices

        for(let i = 0; i < times_list.length; ++i){
            high_prices.push({
                time: times_list[i],
                value: prices_list[i]
            })
        }
    }
    return high_prices
}

export async function get_low_prices(ticker: string){
    const low_prices: low_prices[] = []

    const response = await fetch(`http://localhost:8000/get_low_prices/${ticker}`)
    const high_prices_data = await response.json()

    if(high_prices_data != null){
        const times_list = high_prices_data.times
        const prices_list = high_prices_data.low_prices

        for(let i = 0; i < times_list.length; ++i){
            low_prices.push({
                time: times_list[i],
                value: prices_list[i]
            })
        }
    }
    return low_prices
}

export async function get_volume(ticker: string){
    const volume: volume[] = []

    const response = await fetch(`http://localhost:8000/get_volume/${ticker}`)
    const volume_data = await response.json()

    if(volume_data != null){
        const times_list = volume_data.times
        const volume_list = volume_data.volume

        for(let i = 0; i < times_list.length; ++i){
            volume.push({
                time: times_list[i],
                volume: volume_list[i]
            })
        }
    }
    return volume
}

export async function get_data(closing_prices: closing_prices[], opening_prices: opening_prices[],
    high_prices: high_prices[], low_prices: low_prices[], volume: volume[]
){
    const data: graph_info[] = []
    for(let i = 0; i < closing_prices.length; i++){
        data.push({
            time: closing_prices[i].time,
            open: opening_prices[i].value,
            high: high_prices[i].value,
            low: low_prices[i].value,
            close: closing_prices[i].value,
            volume: volume[i].volume 
        })
    }

    console.log(data)
    return data;   
}

export async function get_current_price(ticker: string)    {
    const response = await fetch(`http://0.0.0.0:8000/get_current_price/${ticker}`)
    const data = await response.json()

    const current_price = data.current_price;
    return current_price;
}

export async function get_percentage_period(ticker:string, period:string){
    const response = await fetch(`http://0.0.0.0:8000/get_percentage_from_period/${ticker}/${period}`)
    const data = await response.json()

    const percentage_change = data.percentage_change

    return percentage_change
  }

  export async function get_previous_close(ticker: string, period : string) {
    try {
        const response = await fetch(`http://0.0.0.0:8000/get_previous_close/${ticker}/${period}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching previous close:', error);
        return 0;
    }
}