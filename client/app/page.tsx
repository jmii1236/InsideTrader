"use client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MetricsCard } from "@/components/metrics-card"
import { StatsChart } from "@/components/stats-chart"
import { VaultTable } from "@/components/vault-table"
import { BarChart3, ChevronDown, Globe, Home, LayoutDashboard, LifeBuoy, Settings, Wallet } from "lucide-react"
import { useState, useEffect} from "react"
import { get_current_price, get_percentage_period ,get_previous_close} from '@/app/utils/stock';
import { getDate } from "@/app/utils/utils"
export default function Page() {
  const [spy_price, set_spy_price] = useState(0)
  const [qqq_price, set_qqq_price] = useState(0)
  const [dow_price, set_dow_price] = useState(0)
  const [spy_percent_change, set_spy_percent_change] = useState(0)
  const [qqq_percent_change, set_qqq_percent_change] = useState(0)
  const [dow_percent_change, set_dow_percent_change] = useState(0) 
  const [spy_prev_close, set_spy_prev_close] = useState(0)
  const [qqq_prev_close, set_qqq_prev_close] = useState(0)
  const [dow_prev_close, set_dow_prev_close] = useState(0)
  const [spy_dollar_change, set_spy_dollar_change] = useState(0)
  const [qqq_dollar_change, set_qqq_dollar_change] = useState(0)
  const [dow_dollar_change, set_dow_dollar_change] = useState(0)
  const [ticker, set_ticker] = useState("")

  useEffect(()=> {
    const fetchData = async () =>{
      const [spy_current_price, qqq_current_price, dow_current_price,
        spy_percentage_change,
        qqq_percentage_change,
        dow_percentage_change,
        spy_previous, qqq_previous, dow_previous] = await Promise.all([
        get_current_price("SPY"),
        get_current_price("QQQ"),
        get_current_price("^DJI"),
        get_percentage_period("SPY","2d"),
        get_percentage_period("QQQ","2d"),
        get_percentage_period("^DJI","2d"),
        get_previous_close("SPY","2d"),
        get_previous_close("QQQ","2d"),
        get_previous_close("^DJI","2d")
      ]
      )
      
      set_spy_price(spy_current_price)
      set_qqq_price(qqq_current_price)
      set_dow_price(dow_current_price)
      set_spy_percent_change(spy_percentage_change)
      set_qqq_percent_change(qqq_percentage_change)
      set_dow_percent_change(dow_percentage_change)

      if (spy_current_price) set_spy_price(spy_current_price);
      if (qqq_current_price) set_qqq_price(qqq_current_price);
      if (dow_current_price) set_dow_price(dow_current_price);

      set_spy_percent_change(spy_percentage_change || 0);
      set_qqq_percent_change(qqq_percentage_change || 0);
      set_dow_percent_change(dow_percentage_change || 0);

      set_spy_prev_close(spy_previous || 0);
      set_qqq_prev_close(qqq_previous || 0);
      set_dow_prev_close(dow_previous || 0);

      const spyChange = spy_current_price - spy_previous;
      set_spy_dollar_change(Number(spyChange.toFixed(2)));

      const qqqChange = qqq_current_price - qqq_previous;
      set_qqq_dollar_change(Number(qqqChange.toFixed(2)));

      const dowChange = dow_current_price - dow_previous;
      set_dow_dollar_change(Number(dowChange.toFixed(2)));

      
    }
    
    fetchData()

    const interval = setInterval(fetchData, 60000);
    
    return () => clearInterval(interval);
  },[])
  return (
    <div className="min-h-screen bg-black text-white">
        <main className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold">Overview</h1>
              <div className="text-sm text-muted-foreground">{getDate()}</div>
            </div>
            <Button variant="outline" className="gap-2">
              WatchList
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <MetricsCard
              title="S&P 500"
              value={spy_price?.toString()}
              change={{ 
                value: `${spy_dollar_change > 0 ? '$+' : '$'}${spy_dollar_change}`,
                percentage: `${spy_percent_change}%`,
                isPositive: spy_dollar_change > 0 
              }}
              onClick={() => {
                  set_ticker("SPY")
                  console.log("Setting SPY Chart")
              }}
            />
            <MetricsCard
              title="Nasdaq 100"
              value= {qqq_price?.toString()}
              change={{ 
                value: `${qqq_dollar_change > 0 ? '$+' : '$'}${qqq_dollar_change}`, 
                percentage: `${qqq_percent_change}%`, 
                isPositive: qqq_dollar_change > 0 
              }}
              onClick={() => {
                set_ticker("QQQ")
                console.log("Setting QQQ Chart")
              }}
            />
            <MetricsCard
              title="Dow 30"
              value={dow_price?.toString()}
              change={{ 
                value: `${dow_dollar_change > 0 ? '$+' : '$'}${dow_dollar_change}`, 
                percentage: `${dow_percent_change}%`, 
                isPositive: dow_dollar_change > 0 
              }}
              onClick={() => {
                set_ticker("^DJI")
                console.log("Setting DOW Chart")
            }}
            />
          </div>
          
          <Card className="mt-6 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">{ticker}</h2>
              <div className="flex gap-2">
                <Button size="sm" variant="ghost">
                  Today
                </Button>
                <Button size="sm" variant="ghost">
                  Last week
                </Button>
                <Button size="sm" variant="ghost">
                  Last month
                </Button>
                <Button size="sm" variant="ghost">
                  Last 6 month
                </Button>
                <Button size="sm" variant="ghost">
                  Year
                </Button>
              </div>
            </div>
            <StatsChart ticker={ticker}/>
          </Card>

          
          <div className="mt-6">
            <VaultTable />
          </div>
        </main>
    </div>
  )
}

