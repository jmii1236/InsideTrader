"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip } from "recharts"
import { get_closing_prices, get_data } from "@/app/utils/stock"
import { useEffect, useState } from "react"
const default_data = [
  { time: "Mar", value: 300 },
  { time: "Mar", value: 300 },
  { time: "Mar", value: 300 },
  { time: "Mar", value: 300 },
  { time: "Mar", value: 300 },
  { time: "Mar", value: 300 },
]
interface StatsChartProps {
  ticker : string,
}
export function StatsChart({ ticker } : { ticker : string}) {
  const [data, set_data] = useState(default_data)
  
  useEffect (() =>
  {
    const fetchData = async () => {
      const [prices] = await Promise.all(
        [get_closing_prices(ticker)]
      )
      set_data(prices)
    }
    fetchData();
  },[ticker])
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="rounded-lg border bg-background p-2 shadow-sm">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex flex-col">
                        <span className="text-[0.70rem] uppercase text-muted-foreground">Value</span>
                        <span className="font-bold text-muted-foreground">{payload[0].value}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[0.70rem] uppercase text-muted-foreground">Date</span>
                        <span className="font-bold">{payload[0].payload.date}</span>
                      </div>
                    </div>
                  </div>
                )
              }
              return null
            }}
          />
          <Line type="monotone" dataKey="value" stroke="#ff6b00" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

