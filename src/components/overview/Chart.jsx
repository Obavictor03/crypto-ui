import { AreaChart, Area, ResponsiveContainer, Tooltip, YAxis, CartesianGrid } from "recharts";
import { useEffect, useState } from "react";
import API from "../../services/api";

export default function ChartSection() {
  const [data, setData] = useState([]);

  // 🔥 Fetch historical BTC data
  const fetchChartData = async () => {
    try {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=365&interval=daily"
      );

      const json = await res.json();

      const formatted = json.prices.map((item) => ({
        time: new Date(item[0]).toLocaleTimeString(),
        price: item[1],
      }));

      setData(formatted);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchChartData();
  }, []);

  return (
    <div className="mt-6 bg-[#0F172A] p-4 rounded-xl">
      
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data} margin={{ right:20 }}>
          
          {/* 🔥 Gradient Definition */}
          <defs>
            <linearGradient id="colorBtc" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
            </linearGradient>
          </defs>

          <YAxis
            orientation="right"
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            domain={["dataMin", "dataMax"]}
            tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
          />


          <Tooltip
            contentStyle={{
              backgroundColor: "#111827",
              border: "none",
            }}
          />

          {/* 🔥 Area (THIS IS THE MAGIC) */}
          <Area
            type="monotone"
            dataKey="price"
            stroke="#ef4444"
            strokeWidth={2}
            fill="url(#colorBtc)"
            dot={false}
          />

          <CartesianGrid
            stroke="#1F2937"
            strokeDasharray="3 3"
            vertical={false}
            domain={[
              (dataMin) => dataMin * 0.995,
              (dataMax) => dataMax * 1.005,
            ]}
          />

        </AreaChart>
      </ResponsiveContainer>

      <div className="flex justify-between text-gray-400 text-xs mt-2">
        <span>Jan 27</span>
        <span>Jan 27</span>
      </div>
    </div>
  );
}