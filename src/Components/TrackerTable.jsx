import React, { useState } from "react";
import { useMoneytracker } from "../Context/MoneyContext";
import { FcFullTrash } from "react-icons/fc";

const TrackerTable = () => {
  const { role,expIncome,setExpIncome,theme } = useMoneytracker();
  const [searchTransaction, setSearchTransaction] = useState("");
 
// console.log(expIncome)
  const filteredCategory = expIncome.filter((c)=>c.category.toLowerCase().includes(searchTransaction.toLowerCase()))


const handleDelete=(id)=>{
 setExpIncome((prev)=>prev.filter((e)=>e.id !== id))
}




return (
  <div>
      
      <div className={`overflow-x-auto  ${theme === 'light' ? 'bg-gray-200' : 'bg-gray-600'} rounded-2xl m-10`}>
        <input type="search" placeholder="search by Category" className=" p-2 m-10 outline rounded-lg" value={searchTransaction} onChange={(e)=>setSearchTransaction(e.target.value)}/>
        <table className="table  text-[10px] md:text-[15px]">
          <thead>
            <tr className=" text-[10px] md:text-[15px]">
              <th>Sr</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Type</th>
              {role === "admin" && <th>Action</th>} 
            </tr>
          </thead>
          <tbody>
            {filteredCategory.map((t,index)=>(
              <tr key={index}>
                <th>{index + 1}</th>
                <td>{new Date(t.date).toLocaleDateString()}</td>
                <td>{t.amount}</td>
                <td>{t.category}</td>
                <td className={`${t.type === 'income' ? 'text-green-400' : 'text-red-400'} font-semibold`}>{t.type}</td>
                {role === "admin" && <td onClick={()=>handleDelete(t.id)} className=" cursor-pointer text-2xl"><FcFullTrash /></td>}
              </tr>
            ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TrackerTable;
