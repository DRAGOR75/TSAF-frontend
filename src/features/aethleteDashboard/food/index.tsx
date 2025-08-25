/** @format */

import { Box } from "@mui/material";
import { ReusableTable } from "../../../common/Table";
import { getFoodDataReq } from "../services/http";
import { useEffect, useState } from "react";

const Food = () => {
  const headers = [
    { label: "Day", value: "day" },
    { label: "Before Training", value: "before_training" },
    {
      label: "During Training (200 ml + 25-30g/2 pc)",
      value: "during_training_200ml",
    },
    { label: "Breakfast", value: "breakfast" },
    { label: "Lunch", value: "lunch" },
    { label: "Snacks (Soup in Winter & Drinks in Summer)", value: "snacks" },
    { label: "Dinner", value: "dinner" },
    { label: "Bed Time", value: "bed_time" },
  ];

  const [foodData, setFoodData] = useState<any[]>([]);

  const fetchAthleteFoodList = async () => {
    try {
      const foodDataList: any[] = await getFoodDataReq();

      const athleteFoodDataList = foodDataList?.reduce(
        (acc: any[], val: any) => {
 
          const dayEntry = acc.find((entry) => entry.day === val.day);

         
          if (!dayEntry) {
            acc.push({
              day: val.day,
              before_training:
                val.duration === "BEFORE TRAINING" ? val.diet : "-",
              during_training_200ml: val.duration.includes("DURING TRAINING")
                ? val.diet
                : "-",
              breakfast: val.duration === "BREAKFAST" ? val.diet : "-",
              lunch: val.duration === "LUNCH" ? val.diet : "-",
              snacks: val.duration.includes("SNACKS") ? val.diet : "-",
              dinner: val.duration === "DINNER" ? val.diet : "-",
              bed_time: val.duration === "BED TIME" ? val.diet : "-",
            });
          } else {
            
            dayEntry.before_training =
              dayEntry.before_training === "-" &&
              val.duration === "BEFORE TRAINING"
                ? val.diet
                : dayEntry.before_training;
            dayEntry.during_training_200ml =
              dayEntry.during_training_200ml === "-" &&
              val.duration.includes("DURING TRAINING")
                ? val.diet
                : dayEntry.during_training_200ml;
            dayEntry.breakfast =
              dayEntry.breakfast === "-" && val.duration === "BREAKFAST"
                ? val.diet
                : dayEntry.breakfast;
            dayEntry.lunch =
              dayEntry.lunch === "-" && val.duration === "LUNCH"
                ? val.diet
                : dayEntry.lunch;
            dayEntry.snacks =
              dayEntry.snacks === "-" && val.duration.includes("SNACKS")
                ? val.diet
                : dayEntry.snacks;
            dayEntry.dinner =
              dayEntry.dinner === "-" && val.duration === "DINNER"
                ? val.diet
                : dayEntry.dinner;
            dayEntry.bed_time =
              dayEntry.bed_time === "-" && val.duration === "BED TIME"
                ? val.diet
                : dayEntry.bed_time;
          }

          return acc;
        },
        []
      );

      setFoodData(athleteFoodDataList);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAthleteFoodList();
  }, []);

  return (
    <Box sx={{ padding: 3 }}>
      <ReusableTable
        headers={headers}
        rows={foodData}
        showAvatar={false}
        handleRowPerPage={() => 10}
        handleCurrentPage={() => 1}
        isSubRow={false}
      />
    </Box>
  );
};

export default Food;
