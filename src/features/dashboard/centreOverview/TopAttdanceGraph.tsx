/** @format */

import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Box } from "@mui/system";
import { Typography, FormControl, Select, MenuItem } from "@mui/material";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { getCentreAttendanceReq } from "./service/https";
import { DashboardDetails, formatText } from "../types";
import { monthMapping } from "../../hooks/UseMonthlyFilter";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const TopAttdanceChart: React.FC = () => {
  const [isSelectedMonth, setIsSelectedMonth] = useState(0);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [topAttdanceList, setTopAttdanceList] = useState<any[]>([]);
  const [filterData, setFilterData] = useState<any[]>([]);
  const [yearArr, setyearArr] = useState<any[]>([]);
  const handleChange = (event: any) => {
    setIsSelectedMonth(event.target.value);
  };
  const fetchCentreAttdanceList = async () => {
    try {
      const graphDataList: any = await getCentreAttendanceReq(
        isSelectedMonth,
        selectedYear
      );

      const attdanceDataList = graphDataList?.list.map(
        (val: DashboardDetails) => ({
          centreName: val?.centreName,
          month: val?.month,
          totalAttendance: val?.totalAttendance,
        })
      );
  
      setTopAttdanceList(attdanceDataList);
      if (filterData.length <= 0) {
        setIsSelectedMonth(graphDataList.filter.month.sort()[0]);
        setFilterData(
          graphDataList.filter.month.sort((a: any, b: any) => a - b)
        );
      }
      if (yearArr.length <= 0) {
        setyearArr(graphDataList.filter.year);
        setSelectedYear(graphDataList.filter.year[0]);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const labels: string[] = topAttdanceList.map((val: any) => val.centreName);
  const formattedLabels: any[] = labels.map(label => formatText(label));
  const dataPoints: number[] = topAttdanceList.map((item: any) =>
    parseInt(item.totalAttendance, 10)
  );
  const data = {
    labels: formattedLabels,
    datasets: [
      {
        data: dataPoints.reverse(),
        backgroundColor: ["rgba(52, 75, 253, 1)"],
        borderColor: ["rgba(52, 75, 253, 1)"],
        hoverBackgroundColor: "rgba(223, 239, 255, 1)",
        hoverBorderColor: "rgba(223, 239, 255, 1)",
        borderWidth: 1,
        borderRadius: 8,
        barThickness: 30,
      },
    ],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: {
          display: false,
        },
        title: {
          display: true,
          color: "rgb(0,0,0,0.8)",
          text: "Centre",

          font: {
            size: 14,
          },
        },
      },
      y: {
        title: {
          display: true,
          text: "Attendance (avg.)",
          color: "rgb(0,0,0,0.8)",
          font: {
            size: 14,
          },
        },
        beginAtZero: true,
        ticks: {
          stepSize: 30,
          max: 30,
          callback: function (value: any) {
            return value;
          },
        },
        grid: {
          borderColor: "rgba(52, 75, 253, 1)",
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
    },
  };
  useEffect(() => {
    fetchCentreAttdanceList();
  }, [isSelectedMonth, selectedYear]);

  return (
    <Box
      bgcolor={"white"}
      width={"100%"}
      padding={3}
      borderRadius={5}
      border={"1px solid rgb(0,0,0,0.1)"}
      boxShadow={"0px 0px 10px 1px rgb(0,0,0,0.1)"}
      sx={{
        width: "100%",
        height: "500px",
        position: "relative",
        padding: "5px 20px",
      }}
    >
      <Box width={"100%"} display={"flex"} justifyContent={"flex-end"}>
        <FormControl
          sx={{
            minWidth: "160px",
            color: "white",
            border: "none",
            marginLeft: "auto",
          }}
        >
          <Select
            value={isSelectedMonth}
            onChange={handleChange}
            displayEmpty
            sx={{
              ...selectStyle,
              color: "white",
              fontWeight: 800,
              backgroundColor: "rgba(18, 76, 146, 1)",
              border: "none",
              "& .MuiSelect-icon": {
                color: "white",
                marginRight: "15px",
                fontSize: "30px",
              },
              "&:hover": {
                backgroundColor: "rgba(18, 76, 146, 1)",
              },
            }}
            IconComponent={KeyboardArrowDownIcon}
            MenuProps={menuProps}
          >
            {filterData?.map((item: any) => (
              <MenuItem key={item} value={item} sx={menuStyle}>
                <Typography sx={menuText}>{monthMapping[item]}</Typography>
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl
          sx={{
            minWidth: "120px",
            color: "white",
            border: "none",
          }}
        >
          <Select
            value={selectedYear}
            onChange={(e: any) => setSelectedYear(e.target.value)}
            displayEmpty
            sx={{
              ...selectStyle,
              color: "white",
              fontWeight: 800,
              backgroundColor: "rgba(18, 76, 146, 1)",
              border: "none",
              "& .MuiSelect-icon": {
                color: "white",
                marginRight: "5px",
                fontSize: "30px",
              },
              "&:hover": {
                backgroundColor: "rgba(18, 76, 146, 1)",
              },
            }}
            IconComponent={KeyboardArrowDownIcon}
            MenuProps={menuProps}
          >
            {yearArr?.map((item: any) => (
              <MenuItem key={item} value={item} sx={menuStyle}>
                <Typography sx={menuText}>{item}</Typography>
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      <Box
        display={"flex"}
        justifyContent={"flex-end"}
        alignItems={"center"}
        mt={1}
        sx={{ maxWidth: "1020px", height: "400px" }}
      >
        <Bar data={data} options={options} />
      </Box>
    </Box>
  );
};

export default TopAttdanceChart;
