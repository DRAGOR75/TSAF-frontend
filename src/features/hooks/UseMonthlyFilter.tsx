/** @format */

import React, { createContext, useContext, useEffect, useState } from "react";
import { getMonthFilterDataReq } from "../services/https";

export const monthMapping = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

interface MonthFilterResponse {
  month: number[];
  monthNumber: number[];
  year: number[];
  centre: string[];
}

interface MonthlyFilterData {
  month: string;
  year: any[];
  centre: string;
  monthNumber: number;
}

interface MonthlyFilterContextProps {
  monthlyFilterData: MonthlyFilterData[];
  selectedGroup: string | undefined;
  setSelectedGroup: React.Dispatch<React.SetStateAction<string | undefined>>;
  fetchMonthlyFilter: () => Promise<void>;
}

const MonthlyFilterContext = createContext<
  MonthlyFilterContextProps | undefined
>(undefined);

export const useMonthlyFilterContext = () => {
  const context = useContext(MonthlyFilterContext);
  if (!context) {
    throw new Error(
      "useMonthlyFilterContext must be used within a MonthlyFilterProvider"
    );
  }
  return context;
};

export const MonthlyFilterProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [monthlyFilterData, setMonthlyFilterData] = useState<
    MonthlyFilterData[]
  >([]);
  const [selectedGroup, setSelectedGroup] = useState<string | undefined>(
    "academy"
  );

  const fetchMonthlyFilter = async () => {
    try {
      if (selectedGroup) {
        const response: MonthFilterResponse = await getMonthFilterDataReq({
          group: selectedGroup,
        });

        const monthFilterDataList = response;

        if (monthFilterDataList && Array.isArray(monthFilterDataList.month)) {
          const sortedMonths = monthFilterDataList.month.sort((a, b) => a - b);

          const monthlyData: MonthlyFilterData[] = sortedMonths.map(
            (month: number) => ({
              monthNumber: month,
              month: monthMapping[month] || "-",
              year: monthFilterDataList.year || [],
              centre: monthFilterDataList.centre[0] || "-",
            })
          );

          setMonthlyFilterData(monthlyData);
        } else {
          console.log("Invalid data structure:", monthFilterDataList);
          setMonthlyFilterData([]);
        }
      }
    } catch (error) {
      console.log("Error fetching monthly filter:", error);
    }
  };

  useEffect(() => {
    fetchMonthlyFilter();
  }, [selectedGroup]);

  return (
    <MonthlyFilterContext.Provider
      value={{
        monthlyFilterData,
        selectedGroup,
        setSelectedGroup,
        fetchMonthlyFilter,
      }}
    >
      {children}
    </MonthlyFilterContext.Provider>
  );
};
