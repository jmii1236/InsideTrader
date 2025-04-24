
 export async function get_economy_news(){
    const response = await fetch("http://localhost:8000/news/economy_news")
    const news = await response.json()
    
    var newlist = [];
    if(news != null){
        newlist = news.results
    }

    
    return newlist
}