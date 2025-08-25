/** @format */

import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  Tooltip,
  Legend,
  CategoryScale,
  Title,
  Filler,
} from "chart.js";
import { Box, FormControl, MenuItem, Select, Typography } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { DashboardDetails, getMonthName } from "../../dashboard/types";
import { getAcademyProcessReq, getAthleteProcessReq } from "../services/https";
import { useLocation, useParams } from "react-router-dom";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
import { getgrassRootMonthAndYearFilterReq } from "../../dashboard/grassroot/service/http";
import { getyearAndMonthFilterFromMonthlyComp } from "../../dashboard/centreOverview/service/https";

ChartJS.register(
  Title,
  Tooltip,
  LineElement,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  Filler
);
export const formatTime = (milliseconds: any) => {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
};

const ProgressGraphCoach = () => {
  const [isSelectedFilter, setIsSelectedFilter] = useState("bouldering");
  const [isSelectedYear, setIsSelectedYear] = useState(
    new Date().getFullYear()
  );
  const [monthlyYearArr, setMonthlyYearArr] = useState<any[]>([]);
  const [weeklyYearArr, setWeeklyYearArr] = useState<any[]>([]);
  const [graphData, setGraphData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const { id } = useParams();
  const location = useLocation();
  const currentPath = location.pathname;
  const currentPage = currentPath.includes("/academy");

  const processFilter = [
    { label: "Bouldering", value: "bouldering" },
    { label: "Speed-Time", value: "speedTime" },
    { label: "Lead Hold", value: "leadHold" },
  ];
  const getSelectedFilterLabel = (selectedValue: string) => {
    const selectedFilter = processFilter.find(
      filter => filter.value === selectedValue
    );
    return selectedFilter ? selectedFilter.label : "Competition Score";
  };
  const fetchMonthlyYears = async () => {
    try {
      const res = await getyearAndMonthFilterFromMonthlyComp();
      setMonthlyYearArr(res?.years.sort((a: any, b: any) => b - a));
    } catch (error) {
      console.log(error);
    }
  };

  const fetchWeeklyYears = async () => {
    try {
      const res = await getgrassRootMonthAndYearFilterReq();
      setWeeklyYearArr(res?.years.sort((a: any, b: any) => b - a));
    } catch (error) {
      console.log(error);
    }
  };
  const fetchAthleteProcessList = async () => {
    try {
      if (id) {
        const graphDataList: any = await getAthleteProcessReq(
          {
            graphType: "month",
            year: isSelectedYear,
          },
          id
        );

        const athleteProcessList = graphDataList?.map(
          (val: DashboardDetails) => ({
            totalPoints: val?.totalPoints,
            label: getMonthName(val?.month),
          })
        );

        setGraphData(athleteProcessList);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const fetchAcademyProcessList = async () => {
    try {
      if (id) {
        const graphDataList: any = await getAcademyProcessReq(
          id,
          isSelectedYear
        );

        const athleteProcessList = graphDataList?.map((val: any) => ({
          leadHold: val?.leadHold,
          boulderingCalc: Number(
            val?.boulderingLabel.split("/")[
              val?.boulderingLabel.split("/").length - 1
            ]
          ),
          speedTimeMs: val?.speedTimeMs,
          leadTimeMs: val?.leadTimeMs,
          leadTimeLabel: val?.leadTimeLabel,
          leadHoldLabel: val?.leadHoldLabel,
          speedTimeLabel: val?.speedTimeLabel,
          boulderingLabel: val?.boulderingLabel,
          label: getMonthName(val?.month),
        }));

        setGraphData(athleteProcessList);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleFilterChange = (event: any) => {
    const newFilter = event.target.value;
    setIsSelectedFilter(newFilter);
    const maxSpeedVal =
      Math.max(...graphData.map(val => val?.speedTimeMs).filter(val => val)) +
      1000;
    const maxLeadVal =
      Math.max(...graphData.map(val => val?.leadTimeMs).filter(val => val)) +
      10000;

    const newFilteredData = graphData.map(item => {
      switch (newFilter) {
        case "bouldering":
          return {
            totalPoints: item.boulderingCalc || 0,
            hoverlabel: item.boulderingLabel || "0",
          };

        case "speedTime":
          return {
            totalPoints: item.speedTimeMs
              ? maxSpeedVal - item.speedTimeMs
              : !Number.isFinite(maxSpeedVal)
              ? 0
              : 0,
            hoverlabel: item.speedTimeLabel || "0",
          };

        case "leadTime":
          return {
            totalPoints: item.leadTimeMs
              ? maxLeadVal - item.leadTimeMs
              : !Number.isFinite(maxLeadVal)
              ? 0
              : 0,
            hoverlabel: item.leadTimeLabel || "0",
          };

        case "leadHold":
          return {
            totalPoints: item.leadHold || 0,
            hoverlabel: item.leadHoldLabel || "0",
          };

        default:
          return {
            totalPoints: 0,
            hoverlabel: "0",
          };
      }
    });

    setFilteredData(newFilteredData);
  };

  const label = graphData.map((item: any) => item?.label);
  const dataPoints = currentPage
    ? filteredData.map((item: any) => parseInt(item?.totalPoints, 10))
    : graphData.map((item: any) => parseInt(item.totalPoints, 10));

  const getGradient = (ctx: CanvasRenderingContext2D) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, "rgba(37, 205, 37, 0.4)");
    gradient.addColorStop(1, "rgba(37, 205, 37, 0)");
    return gradient;
  };
  const maxSpeedVal =
    Math.max(
      ...(graphData.map(val => val?.speedTimeMs).filter(val => val) || 0)
    ) + 1000;
  const data = {
    labels: label,
    datasets: [
      {
        data: dataPoints,
        borderColor: "rgb(0, 153, 51,0.5)",
        backgroundColor: (ctx: any) => getGradient(ctx.chart.ctx),
        borderDash: [5, 5],
        fill: true,
        showLine: true,

        borderRadius: 5,
      },
    ],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        title: {
          display: true,
          color: "rgb(0,0,0,0.8)",
          text: "Month",

          font: {
            size: 14,
          },
        },
      },
      y: {
        title: {
          display: true,
          text: currentPage
            ? getSelectedFilterLabel(isSelectedFilter)
            : "Competition Score",
          color: "rgb(0,0,0,0.8)",

          font: {
            size: 14,
          },
        },
        min: 0,

        callback: function (value: number) {
          return isSelectedFilter === "speedTime"
            ? value === 0
              ? "Max Time"
              : "Min Time"
            : value;
        },

        ticks: {
          stepSize: isSelectedFilter === "speedTime" ? maxSpeedVal / 2 : 30,
          callback: function (value: number) {
            return isSelectedFilter === "speedTime"
              ? value === 0
                ? "Max Time"
                : "Min Time"
              : value;
          },
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: currentPage
        ? {
            callbacks: {
              label: function (context: any) {
                const index = context.dataIndex;
                const hoverLabel = filteredData[index]?.hoverlabel || "0";
                return `${hoverLabel}`;
              },
            },
          }
        : {},
    },
  };
  useEffect(() => {
    if (currentPage) {
      const defaultFilter = "bouldering";
      setIsSelectedFilter(defaultFilter);
      fetchAcademyProcessList();
      handleFilterChange({ target: { value: defaultFilter } });
    } else {
      fetchAthleteProcessList();
    }
  }, [id, isSelectedYear]);

  useEffect(() => {
    handleFilterChange({ target: { value: isSelectedFilter } });
  }, [graphData]);
  useEffect(() => {
    fetchMonthlyYears();
    fetchWeeklyYears();
  }, []);

  return (
    <Box
      sx={{
        position: "relative",
        padding: "5px 10px",
        bgcolor: "white",
        borderRadius: 5,
        height: "448px",
        width: "100%",
        border: "1px solid rgba(0,0,0,0.1)",
        boxShadow: "0px 0px 10px 0px rgba(0,0,0,0.1)",
      }}
    >
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
        padding={currentPage ? 0 : 1}
      >
        <Typography fontSize={"20px"} fontWeight={600}>
          Progress
        </Typography>
        <Box>
          {currentPage ? (
            <FormControl sx={{ color: "white" }}>
              <Select
                value={isSelectedFilter}
                onChange={handleFilterChange}
                displayEmpty
                sx={{
                  ...selectStyle,
                  color: "black",
                  backgroundColor: "white",
                  minWidth: 80,
                  "& .MuiSelect-icon": { color: "black", fontSize: "30px" },
                  "&:hover": { backgroundColor: "white" },
                }}
                IconComponent={KeyboardArrowDownIcon}
                MenuProps={menuProps}
              >
                {processFilter.map(item => (
                  <MenuItem key={item.label} value={item.value} sx={menuStyle}>
                    <Typography sx={{ ...menuText, fontSize: "18px" }}>
                      {item.label}
                    </Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          ) : (
            <></>
          )}
          <FormControl sx={{ color: "white", background: "transparent" }}>
            <Select
              value={isSelectedYear}
              onChange={(e: any) => setIsSelectedYear(e.target.value)}
              displayEmpty
              sx={{
                ...selectStyle,
                color: "black",
                backgroundColor: "transparent",
                "& .MuiSelect-icon": { color: "black", fontSize: "30px" },
                "&:hover": { backgroundColor: "transparent" },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={menuProps}
            >
              {(currentPage ? monthlyYearArr : weeklyYearArr)?.map(item => (
                <MenuItem key={item} value={item} sx={menuStyle}>
                  <Typography sx={{ ...menuText, fontSize: "20px" }}>
                    {item}
                  </Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>
      <Box sx={{ width: "100%", height: "360px" }}>
        <Line data={data} options={options} />
      </Box>
    </Box>
  );
};

export default ProgressGraphCoach;
