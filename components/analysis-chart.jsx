"use client"
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  ResponsiveContainer,
  Cell // Import Cell for individual bar styling
} from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent
} from "@/components/ui/chart"

const chartConfig = {
  score: {
    label: "Score",
  }
}

// Helper function to determine color based on score (1-10)
const getScoreColor = (score) => {
  if (score >= 8) return "#22c55e" // Green (Success)
  if (score >= 5) return "#eab308" // Yellow (Warning)
  return "#ef4444" // Red (Destructive)
}

export function AnalysisChart({ data }) {
  return (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.2} />
          <XAxis
            dataKey="date"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tick={{ fontSize: 12 }}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar
            dataKey="score"
            radius={[6, 6, 0, 0]}
            barSize={40}
          >
            {/* Map through data to apply custom colors to each bar */}
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={getScoreColor(entry.score)} 
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}