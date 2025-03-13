


function get_opening_prices(){
    const opening_prices = null;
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
        }
    }
    return ;
}