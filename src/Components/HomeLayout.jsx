import React from "react";
import Header from "./Header";
import TrackerCard from "./TrackerCard";
import AddExpIncome from "./AddExpIncome";
import TrackerTable from "./TrackerTable";
import { useMoneytracker } from "../Context/MoneyContext";
import ChartVizualisation from "./ChartVizualisation";

const HomeLayout = () => {
  const { role } = useMoneytracker();
  console.log(role);
  return (
    <div>
      <Header />
      <TrackerCard />
      <TrackerTable />
      <ChartVizualisation />
    </div>
  );
};

export default HomeLayout;
