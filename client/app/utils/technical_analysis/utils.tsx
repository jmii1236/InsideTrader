
export interface closing_prices{
    time: Date,
    closing_price: number
}

export interface opening_prices{
    time: Date,
    opening_price: number
}

export interface high_prices{
    time: Date,
    high_price: number
}

export interface low_prices{
    time: Date,
    low_price: number
}

export interface volume{
    time: Date,
    volume: number
}

export interface graph_info{
    date: Date,
    open: number,
    high: number,
    low: number,
    close: number,
    volume: number,
}


export async function get_closing_prices(ticker: string){
    const closing_prices: closing_prices[] = []
    const response = await fetch(`http://0.0.0.0:8000/get_closing_prices/${ticker}`)
    const closing_prices_data = await response.json()

    
    if (closing_prices_data != null){
        const times_list = closing_prices_data.times
        const closing_prices_list = closing_prices_data.closing_prices

        for (let i = 0; i < times_list.length; ++i){
            closing_prices.push({
                time: times_list[i],
                closing_price: closing_prices_list[i]
            })
        }
        
    }
    return closing_prices;
}

export async function get_opening_prices(ticker: string){
    const opening_prices: opening_prices[] = []

    const response = await fetch(`http://0.0.0.0:8000/get_opening_prices/${ticker}`)
    const opening_prices_data = await response.json()

    if(opening_prices_data != null){
        const times_list = opening_prices_data.times
        const prices_list = opening_prices_data.opening_prices

        for(let i = 0; i < times_list.length; ++i){
            opening_prices.push({
                time: times_list[i],
                opening_price: prices_list[i]
            })
        }
    }
    return opening_prices
}

export async function get_high_prices(ticker: string){
    const high_prices: high_prices[] = []

    const response = await fetch(`http://0.0.0.0:8000/get_high_prices/${ticker}`)
    const high_prices_data = await response.json()

    if(high_prices_data != null){
        const times_list = high_prices_data.times
        const prices_list = high_prices_data.high_prices

        for(let i = 0; i < times_list.length; ++i){
            high_prices.push({
                time: times_list[i],
                high_price: prices_list[i]
            })
        }
    }

    return high_prices
}

export async function get_low_prices(ticker: string){
    const low_prices: low_prices[] = []

    const response = await fetch(`http://0.0.0.0:8000/get_low_prices/${ticker}`)
    const high_prices_data = await response.json()

    if(high_prices_data != null){
        const times_list = high_prices_data.times
        const prices_list = high_prices_data.low_prices

        for(let i = 0; i < times_list.length; ++i){
            low_prices.push({
                time: times_list[i],
                low_price: prices_list[i]
            })
        }
    }

    return low_prices
}

export async function get_volume(ticker: string){
    const volume: volume[] = []

    const response = await fetch(`http://0.0.0.0:8000/get_volume/${ticker}`)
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
            date: closing_prices[i].time,
            open: opening_prices[i].opening_price,
            high: high_prices[i].high_price,
            low: low_prices[i].low_price,
            close: closing_prices[i].closing_price,
            volume: volume[i].volume 
        })
    }

    console.log(data)
    return data;   
}