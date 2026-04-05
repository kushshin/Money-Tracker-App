import React from "react";
import { useMoneytracker } from "../Context/MoneyContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import Insights from "./Insights";

const ChartVizualisation = () => {
  const { expIncome,theme } = useMoneytracker();
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28EFF"];
  let balance = 0;

  const chartData = expIncome.map((t) => {
    balance += t.type === "income" ? t.amount : -t.amount;
    return { date: t.date, balance };
  });
  // console.log(chartData)

  const categoryExp = expIncome.reduce((acc, t) => {
    if (t.type === "expense") {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
    }
    return acc;
  }, {});

  console.log(categoryExp);

  const PieData = Object.keys(categoryExp).map((key) => ({
    category: key,
    value: categoryExp[key],
  }));
  console.log(PieData);

  return (
    <div className={`md:grid md:grid-cols-3 md:gap-4 m-10 p-4 rounded-2xl  ${theme === 'light' ? 'bg-gray-200' : 'bg-gray-600'}`}>
      <div className={`${theme === 'light' ? 'bg-base-200' : 'bg-gray-400'} p-4 rounded-2xl shadow mb-4`}>
        <h3 className="text-lg font-semibold mb-3">Balance Trend</h3>
        <LineChart width={350} height={350} data={chartData}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line dataKey="balance" />
        </LineChart>
      </div>
      <div className={`${theme === 'light' ? 'bg-base-200' : 'bg-gray-400'} p-4 rounded-2xl shadow mb-4`}>
        <h3 className="text-lg font-semibold mb-3">Spending</h3>
        <PieChart width={350} height={350}>
          <Pie
            data={PieData}
            dataKey="value"
            nameKey="category"
            cx="50%"
            cy="50%"
            outerRadius={80}
            label
          >
            {PieData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </div>
      <Insights/>
    </div>
  );
};

export default ChartVizualisation;
