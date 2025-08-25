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
import { getWeekFilterReq, getWeeklyTrendsReq } from "./services/http";
import { DashboardDetails, formatText } from "../types";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const VerticalBarChart = ({ groupVal }: { groupVal: string }) => {
  const [isSelectedGroup, setIsSelectedGroup] = useState<string>("grassroot");
  const [isSelectedWeekYear, setIsSelectedWeekYear] = useState<string>(
    new Date().getFullYear().toString()
  );
  const [graphData, setGraphData] = useState<any[]>([]);
  const [filterData, setFilterData] = useState<any[]>([]);
  const [weekYearFilterData, setWeekYearFilterData] = useState<any[]>([]);
  useEffect(() => {
    setIsSelectedGroup(groupVal);
  }, [groupVal]);

  const handleChange = (event: any) => {
    setIsSelectedGroup(event.target.value);
  };
  const fetchweeklyTrendsList = async () => {
    try {
      const graphDataList: any = await getWeeklyTrendsReq({
        group: isSelectedGroup,
        year: isSelectedWeekYear,
      });

      const weeklyTrendsList = graphDataList?.list.map(
        (val: DashboardDetails) => ({
          percentageOfMax: val?.percentageOfMax,
          competitionDate: val?.competitionDate,
          totalPoints: val?.totalPoints || 0,
        })
      );

      setGraphData(weeklyTrendsList);
      setFilterData(graphDataList.filter?.group);
    } catch (error) {
      console.log(error);
    }
  };
  const fetchWeekFilterList = async () => {
    try {
      const weeklyList: any = await getWeekFilterReq();
      const years = [
        ...new Set(weeklyList.map((item: any) => new Date(item).getFullYear())),
      ].sort((a: any, b: any) => b - a);

      setWeekYearFilterData(years);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchWeekFilterList();
  }, []);

  const filteredGraphData = graphData.filter(
    (item: any) => parseInt(item.percentageOfMax, 10) !== 0
  );

  const label = filteredGraphData.map(
    (_: any, index: number) => `week ${index + 1}`
  );

  const dataPoints = filteredGraphData.map((item: any) =>
    parseInt(item.percentageOfMax, 10)
  );

  const data = {
    labels: label,
    datasets: [
      {
        data: dataPoints,
        backgroundColor: ["rgba(166, 102, 198, 1)"],
        borderColor: ["rgba(166, 102, 198, 1)"],
        borderWidth: 1,
        borderRadius: 5,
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
          text: "week",
          color: "rgb(0,0,0,0.8)",
          font: {
            size: 14,
          },
        },
      },
      y: {
        title: {
          display: true,
          text: "Score",
          color: "rgb(0,0,0,0.8)",
          font: {
            size: 14,
          },
        },
        beginAtZero: true,
        ticks: {
          stepSize: 20,
          max: 100,
        },
        grid: {
          borderColor: "#ddd",
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            const index = context.dataIndex;
            const competitionDate = graphData[index]?.competitionDate || "N/A";
            const totalPoints = graphData[index]?.totalPoints || "N/A";

            return [`${competitionDate}`, `Point: ${totalPoints}`];
          },
        },
        backgroundColor: "rgba(0, 0, 0, 0.9)",
        titleColor: "#fff",
        bodyColor: "#fff",
        borderColor: "#333",
        borderWidth: 1,
        titleFont: {
          weight: "bold",
          size: 14,
        },
        bodyFont: {
          size: 15,
          letterSpacing: 5,
        },
        padding: 10,
      },
    },
    hover: {
      mode: "nearest",
      intersect: true,
    },
  };
  useEffect(() => {
    fetchweeklyTrendsList();
  }, [isSelectedGroup, isSelectedWeekYear]);

  return (
    <Box
      sx={{
        width: "100%",
        height: "180px",
        position: "relative",
        padding: "5px 20px",
      }}
    >
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Typography fontSize={"20px"} fontWeight={600}>
          Weekly Perfomance
        </Typography>
        <Box>
          <FormControl
            sx={{
              minWidth: "180px",
              color: "white",
              border: "none",
            }}
          >
            <Select
              value={isSelectedGroup}
              onChange={handleChange}
              displayEmpty
              sx={{
                ...selectStyle,

                color: "black",
                backgroundColor: "white",
                border: "none",
                "& .MuiSelect-icon": {
                  color: "black",
                  marginRight: "15px",
                  fontSize: "30px",
                },

                "&:hover": {
                  backgroundColor: "white",
                },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={menuProps}
            >
              {filterData?.map((item: any) => (
                <MenuItem key={item} value={item} sx={menuStyle}>
                  <Typography sx={menuText}>{formatText(item)}</Typography>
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
              value={isSelectedWeekYear}
              onChange={e => setIsSelectedWeekYear(e.target.value)}
              displayEmpty
              sx={{
                ...selectStyle,
                color: "black",
                backgroundColor: "white",
                border: "none",
                "& .MuiSelect-icon": {
                  color: "black",
                  marginRight: "15px",
                  fontSize: "30px",
                },
                "&:hover": {
                  backgroundColor: "white",
                },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={menuProps}
            >
              {weekYearFilterData?.map((item: any) => (
                <MenuItem key={item} value={item} sx={menuStyle}>
                  <Typography sx={menuText}>{formatText(item)}</Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>
      <Bar data={data} options={options} />
    </Box>
  );
};

export default VerticalBarChart;
