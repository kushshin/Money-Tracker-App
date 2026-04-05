import React, { useEffect, useState } from "react";
import { FcEditImage } from "react-icons/fc";
import { useMoneytracker } from "../Context/MoneyContext";

const AddExpIncome = () => {
  const { expIncome, setExpIncome, theme } = useMoneytracker();
  const [transactions, setTransactions] = useState({
    amount: "",
    date: "",
    category: "",
    type: "",
  });

  const handleAdd = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    // console.log(name,value)
    setTransactions((prev) => ({ ...prev, [name]: value }));
  };

  const addTransaction = () => {
    if (
      !transactions.amount ||
      !transactions.date ||
      !transactions.category ||
      !transactions.type
    ) {
      alert("all the fields required");
      return;
    }
    const addNewTransaction = {
      id: Date.now(),
      ...transactions,
      amount: Number(transactions.amount),
    };

    setExpIncome((prev) => [...prev, addNewTransaction]);
    setTransactions({
      amount: "",
      date: "",
      category: "",
      type: "",
    });
  };

  return (
    <div>
      <div>
        <button
          className="btn"
          onClick={() => document.getElementById("my_modal_3").showModal()}
        >
          Add Transaction
        </button>
        <dialog id="my_modal_3" className="modal">
          <div className="modal-box w-[400px]">
            <form method="dialog">
              <button
                className={`${theme === "light" ? "bg-gray-200" : "bg-gray-600"} btn btn-sm btn-circle btn-ghost absolute right-2 top-2`}
              >
                ✕
              </button>
            </form>
            <fieldset
              className={`fieldset ${theme === "light" ? "bg-gray-200" : "bg-gray-600"} border-base-300 rounded-box w-xs border p-4`}
            >
              <legend className="fieldset-legend">
                Add Expenses and Income Details
              </legend>

              <label className="label">Date</label>
              <input
                type="Date"
                className="input"
                placeholder="Enter Date"
                value={transactions.date}
                name="date"
                onChange={handleAdd}
              />

              <label className="label">Amount</label>
              <input
                type="text"
                className="input"
                placeholder="Enter Amount"
                value={transactions.amount}
                name="amount"
                onChange={handleAdd}
              />

              <label className="label">Category</label>
              <input
                type="text"
                className="input"
                placeholder="Enter Category"
                value={transactions.category}
                name="category"
                onChange={handleAdd}
              />

              <label className="label">Type</label>
              <select
                className="input"
                name="type"
                value={transactions.type}
                onChange={handleAdd}
              >
                <option value="">Select</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              <button
                className="btn btn-ghost text-xl"
                onClick={addTransaction}
              >
                Add Transaction
              </button>
            </fieldset>
          </div>
        </dialog>
      </div>
    </div>
  );
};

export default AddExpIncome;
