"use client";

import {
  ResponsiveContainer,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Area,
  Tooltip,
} from "recharts";

interface ChartData {
  week: string;
  products: number;
}

export default function ProductsChart({ data }: { data?: ChartData[] }) {
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="week"
            stroke="#666"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#666"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            allowDecimals={false}
          />
          <Area
            type="monotone"
            dataKey="products"
            stroke="#025043"
            fill="#81cdc6"
            fillOpacity={0.2}
            strokeWidth={1}
            dot={{ fill: "#025043", strokeWidth: 2, r: 2 }}
            activeDot={{ fill: "#025043", r: 4 }}
          />

          <Tooltip
            contentStyle={{
              borderRadius: "8px",
              padding: "8px",
              borderColor: "#025043",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
