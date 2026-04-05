import React from "react";
import { MdAccountBalanceWallet } from "react-icons/md";
import { GiExpense } from "react-icons/gi";
import { SiMoneygram } from "react-icons/si";
import { useMoneytracker } from "../Context/MoneyContext";

const TrackerCard = () => {
  const { expIncome,theme } = useMoneytracker();
  // console.log(expIncome)

  const totalIncome = expIncome
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);
  // console.log(totalIncome)
  const totalExpenses = expIncome
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);
  // console.log(totalExpenses)

  const totalBalance = totalIncome - totalExpenses;
  // console.log(totalBalance)
  return (
    <div>
      <div className={`shadow m-10 md:flex justify-center ${theme === 'light' ? 'bg-gray-200' : 'bg-gray-600'} rounded-lg `}>
        <div className="stat">
          <div className="stat-figure text-secondary text-[40px]">
           <MdAccountBalanceWallet />
          </div>
          <div className="stat-title font-semibold">Total Balance</div>
          <div className="stat-value">{totalBalance}</div>
        </div>

        <div className="stat">
          <div className="stat-figure text-secondary text-[40px]">
          <SiMoneygram />
          </div>
          <div className="stat-title font-semibold">Income</div>
          <div className="stat-value">{totalIncome}</div>
        </div>

        <div className="stat">
          <div className="stat-figure text-secondary text-[40px]">
           <GiExpense />
          </div>
          <div className="stat-title font-semibold">Expenses</div>
          <div className="stat-value">{totalExpenses}</div>
        </div>
      </div>
    </div>
  );
};

export default TrackerCard;
