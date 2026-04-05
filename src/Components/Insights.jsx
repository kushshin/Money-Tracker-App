import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { useMoneytracker } from "../Context/MoneyContext";

const Insights = () => {
  const { expIncome,theme } = useMoneytracker();

  const spendings = {};
  expIncome.forEach((t) => {
    if (t.type === "expense") {
      spendings[t.category] = (spendings[t.category] || 0) + t.amount;
    }
  });
  //   console.log(spendings)
  const topSpending = Object.entries(spendings).sort((a, b) => b[1] - a[1])[0];
  //   console.log(topSpending)
  const chartData = topSpending
    ? [{ category: topSpending[0], amount: topSpending[1] }]
    : [];
  return (
    <div className={`${theme === 'light' ? 'bg-base-200' : 'bg-gray-400'} p-4 rounded-2xl shadow mb-4 `}>
      <h3 className="text-lg font-semibold mb-3">Top Spending</h3>
      <BarChart width={350} height={350} data={chartData}>
        <XAxis dataKey="category" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="amount" fill="#8884d8" />
      </BarChart>
    </div>
  );
};

export default Insights;
