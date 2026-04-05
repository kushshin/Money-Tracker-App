import React from "react";
import AddExpIncome from "./AddExpIncome";
import { FaSun } from "react-icons/fa";
import { FaMoon } from "react-icons/fa6";
import { useMoneytracker } from "../Context/MoneyContext";

const Header = () => {
  const { role, setRole,theme,handleTheme } = useMoneytracker();
  return (
    <div>
      <div className={`navbar shadow-sm flex justify-around  ${theme === 'light' ? 'bg-gray-200' : 'bg-gray-600'}`}>
        <div className="flex items-center gap-4">
          <img src="./mt-logo.png" alt="" className="w-[160px] h-[70px]" />
        </div>
        <div className="flex gap-4">
          {role === "admin" && <AddExpIncome />}
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user" className={` ${theme === 'light' ? 'bg-gray-200' : 'bg-gray-600'}`}>user</option>
            <option value="admin" className={` ${theme === 'light' ? 'bg-gray-200' : 'bg-gray-600'}`}>Admin</option>
          </select>
        </div>
        <div>
   <button onClick={handleTheme} className="text-[28px] cursor-pointer">{theme === 'light' ? <FaMoon /> : <FaSun />}</button>   
      
        </div>
      </div>
    </div>
  );
};

export default Header;
