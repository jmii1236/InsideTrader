"use client"
import { useState, useEffect } from 'react';
import { Search, Bell } from 'lucide-react';

interface news_items {
    id: number;
    title: string;
    source: string;
    time: string;
    summary: string;
    imageUrl: string;
    category: 'economy';
    // i only have one cat here, but more can be added like tech, business, etc.
}

interface market_info {
    name: string;
    price: string;
    change: string;
    changePercent: string;
    isPositive: boolean;
}

export default function EconomyNews() {
    const [isLoaded, setIsLoaded] = useState(false);
    const [activeCategory, setActiveCategory] = useState('all');
    const [newsItems, set_newsItems] = useState<news_items[]>([
      // ex news story
        {
            id: 1,
            title: "Fed holds rates steady, signals caution on inflation path",
            source: "Financial Times",
            time: "2h ago",
            summary: "Federal Reserve officials voted unanimously to maintain interest rates at their current level, citing persistent inflation concerns despite recent positive economic data.",
            imageUrl: "/api/placeholder/120/90",
            category: 'economy'
        },
        
    ]);
    
    // ex market data 
    const [marketData, set_marketData] = useState<market_info[]>([
        { name: "S&P 500", price: "5,278.12", change: "+12.48", changePercent: "+0.24%", isPositive: true },
        { name: "Dow 30", price: "39,104.67", change: "-87.21", changePercent: "-0.22%", isPositive: false },
        
    ]);

    // for when there are multiple news categories 
    const [filtered_News_Cat, set_filtered_News_Cat] = useState<news_items[]>([]);

    async function filterTheNewsCats() {
        if (activeCategory === 'all') {
            set_filtered_News_Cat(newsItems)
        } else {
            const filtered = newsItems.filter(item => item.category === activeCategory);
            set_filtered_News_Cat(filtered)
        }
    }

    useEffect(() => {
        //!Testing needs to modify
        const fetchData = async () => {
            // fetch data from api, backend responsibility 
            console.log("fetching data here")
        }
        fetchData()
            // make sure to catch any error
            .catch(console.error);

        filterTheNewsCats()
            // for when there are multiple news categories
            .catch(console.error)


        setTimeout(() => {
            setIsLoaded(true);
        }, 300);


    }, [])

    useEffect(() => {
        // for when there are multiple news categories
        filterTheNewsCats()
            .catch(console.error)
    }, [activeCategory])

    return (
      <div className='overflow-x-auto p-4 max-w-full min-h-screen bg-black text-white'>
          {/* Economy Header */}
          <div className={`p-6 bg-black border-b border-gray-700 transition-all duration-500 ease-in-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div className="flex items-center justify-between mb-4">
                  <h1 className="text-3xl font-bold text-yellow-400">Market News</h1>
                  <div className="flex items-center space-x-4">
                      <div className="relative">
                          <input
                              type="text"
                              placeholder="Search "
                              className="px-4 py-2 rounded-full bg-black border-2 border-gray-700 hover:border-yellow-400 focus:border-yellow-400 focus:outline-none"
                          />
                          <Search className="absolute right-3 top-3 h-5 w-5 text-gray-400" />
                      </div>
                      {/*for a notifications page, will implement eventually*/}
                      <Bell className="h-6 w-6 text-gray-400 hover:text-yellow-400 cursor-pointer" />
                  </div>
              </div>
              <div className="flex space-x-6 text-sm">
                  <button 
                      onClick={() => setActiveCategory('all')}
                      className={`pb-2 ${activeCategory === 'all' ? 'text-yellow-400 border-b-2 border-yellow-400 font-medium' : 'text-gray-400'}`} >
                      All News
                  </button>
                  
              </div>
          </div>

          {/* Main News Dash */}
          <div className="flex flex-col md:flex-row p-6 gap-8">
              {/* Market Overview - for market status*/}
              <div className={`w-full md:w-1/4 transition-all duration-500 ease-in-out delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  <div className="bg-black rounded-2xl border-2 border-gray-700 p-4 mb-6">
                      <h2 className="text-xl font-bold mb-4 flex items-center">
                          Market Overview
                      </h2>
                      <div className="space-y-4">
                          {marketData.map((item, index) => (
                              <div 
                                  key={index}
                                  className={`transition-opacity duration-300 ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`} 
                                  style={{ transitionDelay: `${200 + (index * 50)}ms` }}
                              >
                                  <div className="flex justify-between items-center">
                                      <span className="font-medium truncate">{item.name}</span>
                                      <span className="font-medium ml-2">{item.price}</span>
                                  </div>
                                  <div className="flex justify-end">
                                      <span className={`text-sm ${item.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                                          {item.change} ({item.changePercent})
                                      </span>
                                  </div>
                              </div>
                          ))}
                      </div>
                  </div>
                  
                  <div className="bg-black rounded-2xl border-2 border-gray-700 p-4">
                    {/* Economic Calendar - for events*/}
                      <h2 className="text-xl font-bold mb-4 flex items-center">
                          Economic Calendar
                      </h2>
                      <div className="space-y-3">
                          <div className="border-b border-gray-700 pb-2 hover:bg-black">
                              <div className="flex justify-between">
                                  <span className="text-sm text-gray-400">9:30 AM</span>
                                  {/* unsure of what to actually put, details of the cal can be changed but these are just placeholders */}
                                  <span className="text-sm font-medium text-yellow-400">High Impact</span>
                              </div>
                              <div className="font-medium truncate">Initial Jobless Claims</div>
                          </div>
                          
                      </div>
                  </div>
              </div>

              {/* News Stories Section */}
              <div className={`w-full md:w-3/4 transition-all duration-500 ease-in-out delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  <div className="bg-black rounded-2xl border-2 border-gray-700 p-6 shadow-lg">
                      <h2 className="text-2xl font-bold mb-6 flex items-center">
                          Top News
                      </h2>
                      <div className="space-y-6">
                          {newsItems.map((news, index) => {
                              // Only show news matching the selected category
                              if (activeCategory !== 'all' && news.category !== activeCategory) {
                                  return null;
                              }

                              return (
                                  <div 
                                      key={news.id}
                                      className={`flex flex-col sm:flex-row border-b border-gray-700 pb-6 hover:bg-gray-700 rounded-lg p-3 transition-opacity duration-300 ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                                      style={{ transitionDelay: `${300 + (index * 100)}ms` }}
                                  >
                                      <div className="flex-shrink-0 sm:mr-6 mb-4 sm:mb-0">
                                          <img 
                                              src={news.imageUrl} 
                                              alt={news.title} 
                                              className="w-full sm:w-30 h-24 rounded-lg object-cover"
                                          />
                                      </div>
                                      <div className="flex-1 overflow-hidden">
                                          <div className="flex flex-wrap items-center text-sm text-gray-400 mb-1">
                                              <span className="mr-2">{news.source}</span>
                                              <span>•</span>
                                              <span className="ml-2">{news.time}</span>
                                              <span className="ml-2 px-2 py-0.5 rounded-full bg-black text-xs">
                                                  {news.category.charAt(0).toUpperCase() + news.category.slice(1)}
                                              </span>
                                          </div>
                                          <h3 className="text-lg font-bold mb-2 hover:text-yellow-400 cursor-pointer truncate">
                                              {news.title}
                                          </h3>
                                          <p className="text-gray-300 line-clamp-3">
                                              {news.summary}
                                          </p>
                                      </div>
                                  </div>
                              );
                          })}
                      </div>
                  </div>
              </div>
          </div>
      </div>
  );
}
