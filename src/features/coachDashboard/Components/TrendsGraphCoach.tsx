/** @format */

import React, { useEffect, useState } from "react";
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
import { FormControl, MenuItem, Select, Typography } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { getAthleteWeeklyTrendsReq } from "../services/https";

import { useParams } from "react-router-dom";
import { getgrassRootMonthAndYearFilterReq } from "../../dashboard/grassroot/service/http";
import {
  selectStyle,
  menuProps,
  menuStyle,
  menuText,
} from "../../../common/Style";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const TrendsGraphCoach: React.FC = () => {
  const { id } = useParams();
  const [graphData, setGraphData] = useState<any[]>([]);
  const [selectedYear, setSelectedYear] = useState<any>(
    new Date().getFullYear()
  );
  const [yearArr, setYearArr] = useState<any[]>([]);
  const fetchWeeklyYears = async () => {
    try {
      const res = await getgrassRootMonthAndYearFilterReq();
      setYearArr(res?.years.sort((a: any, b: any) => b - a));
    } catch (error) {
      console.log(error);
    }
  };
  const fetchweeklyTrendsList = async () => {
    try {
      if (id) {
        const graphDataList: any = await getAthleteWeeklyTrendsReq(
          {
            year: selectedYear,
          },
          id
        );

        const weeklyTrendsList = graphDataList?.map((val: any) => ({
          points: val?.points,
          date: val?.date,
          year: val?.year,
        }));

        setGraphData(weeklyTrendsList);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const label = graphData.map((_: any, index: number) => `week ${index + 1}`);
  const dataPoints = graphData.map((item: any) => parseInt(item.points, 10));
  const data = {
    labels: label,
    datasets: [
      {
        data: dataPoints,
        backgroundColor: ["rgba(166, 102, 198, 1)"],
        borderColor: ["rgba(166, 102, 198, 1)"],
        borderWidth: 1,
        borderRadius: 8,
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
          text: "Week",
          color: "rgb(0,0,0,0.8)",
          font: {
            size: 14,
          },
        },
        grid: {
          display: false,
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
          stepSize: 50,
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
    },
  };
  useEffect(() => {
    fetchweeklyTrendsList();
  }, [id, selectedYear]);
  useEffect(() => {
    fetchWeeklyYears();
  }, []);
  return (
    <Box
      sx={{
        width: "100%",
        bgcolor: "white",
        borderRadius: 5,
        height: "232px",
        border: "1px solid rgb(0,0,0,0.1)",
        boxShadow: "0px 0px 10px 1px rgb(0,0,0,0.1)",
        padding: { xs: "0px 10px", md: "0px 20px" }, // Responsive padding
      }}
    >
      <Box
        sx={{
          position: "relative",
        }}
      >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          p={0}
          height={54}
        >
          <Typography
            fontSize={{ xs: "16px", md: "20px" }}
            fontWeight={600}
            noWrap
          >
            Weekly Performance
          </Typography>
          <FormControl sx={{ color: "white", background: "transparent" }}>
            <Select
              value={selectedYear}
              onChange={(e: any) => setSelectedYear(e.target.value)}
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
              {yearArr?.map(item => (
                <MenuItem key={item} value={item} sx={menuStyle}>
                  <Typography sx={{ ...menuText, fontSize: "20px" }}>
                    {item}
                  </Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
        <Box height={178}>
          <Bar data={data} options={options} />
        </Box>
      </Box>
    </Box>
  );
};

export default TrendsGraphCoach;
