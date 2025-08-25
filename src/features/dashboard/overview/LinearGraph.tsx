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
} from "chart.js";
import { Box, FormControl, Select, MenuItem, Typography } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown"; // Icon for the Select component
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
import {
  getAthletePerformanceFilterReq,
  getAthletePerformanceGraphReq,
} from "./services/http";
import { DashboardDetails, formatText } from "../types";
import { monthMapping } from "../../hooks/UseMonthlyFilter";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  Tooltip,
  Legend,
  CategoryScale
);

const LineGraph = ({ changeGroup }: { changeGroup?: any }) => {
  const [graphData, setGraphData] = useState<any[]>([]);
  const [yearFilter, setYearFilter] = useState<any>([]);
  const [ifscFilter, setIfscFilter] = useState<string[]>([]);
  const [nationalFilter, setNationalFilter] = useState<string[]>([]);
  const [filters, setFilters] = useState<{
    ifsc: string;
    national: string;
    group: string | any;
    year: string;
  }>({
    ifsc: "",
    national: "",
    group: "",
    year: `${new Date().getFullYear()}`,
  });

  useEffect(() => {
    if (filters && filters.group) {
      changeGroup(filters.group);
    }
  }, [filters.group]);
  const handleChange = (event: any) => {
    setFilters({ ...filters, [event.target.name]: event.target.value });
  };
  const fetchAthletePerformanceGraphList = async () => {
    if (
      ifscFilter.length > 0 &&
      yearFilter.length > 0 &&
      nationalFilter.length > 0
    ) {
      try {
        const athletePerformanceList: any = await getAthletePerformanceGraphReq(
          {
            ...filters,
          }
        );

        const graphDataList = athletePerformanceList?.list.map(
          (val: DashboardDetails) => ({
            month: monthMapping[val?.month],
            year: val?.year,
            percentageOfMax: val?.percentage,
          })
        );

        setGraphData(graphDataList);
      } catch (error) {
        console.log(error);
      }
    }
  };
  const fetchAthletePerformanceFilterList = async () => {
    try {
      const athletePerformanceList: any = await getAthletePerformanceFilterReq({
        group: filters.group || "focus-group",
      });
      const ifsc = athletePerformanceList.ifsc.filter((val: string) => val);
      const national = athletePerformanceList.national.filter(
        (val: string) => val
      );
      const years = athletePerformanceList.years
        .filter((val: string) => val)
        .sort((a: any, b: any) => Number(b) - Number(a)); 
      
      setIfscFilter(ifsc);
      setYearFilter(years);
      setNationalFilter(national);

      if (
        !filters.group ||
        !filters.ifsc ||
        !filters.national ||
        !filters.year
      ) {
        setFilters({
          group: "focus-group",
          ifsc: ifsc[0],
          national: national[0],
          year: years[0],
        });
      }
    } catch (error) {
      console.log(error);
    }
  };
  const label = graphData.map((val: any) => val.month);

  const dataPoints = graphData.map((item: any) =>
    parseInt(item.percentageOfMax, 10)
  );

  const data = {
    labels: label,
    datasets: [
      {
        data: dataPoints,
        borderColor: "rgba(166, 102, 198, 1)",
        backgroundColor: "rgba(166, 102, 198, 0.2)",
        pointBackgroundColor: "rgba(166, 102, 198, 1)",
        pointBorderColor: "rgba(166, 102, 198, 1)",
        pointHoverBackgroundColor: "rgba(166, 102, 198, 1)",
        pointHoverBorderColor: "rgba(166, 102, 198, 1)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    scales: {
      x: {
        title: {
          display: true,
          text: "Month",
          color: "rgb(0,0,0,0.8)",
          font: {
            size: 14,
          },
        },
      },
      y: {
        title: {
          display: true,
          text: "Competition Score",
          color: "rgb(0,0,0,0.8)",
          font: {
            size: 14,
          },
        },

        min: 0,
        callback: function (value: any) {
          return value;
        },
        ticks: {
          stepSize: 100,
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
    if (filters) {
      fetchAthletePerformanceFilterList();
    }
  }, [filters?.group]);
  useEffect(() => {
    fetchAthletePerformanceGraphList();
  }, [ifscFilter, nationalFilter, filters, yearFilter]);

  return (
    <Box display="flex" flexDirection="column" width="100%">
      <Box
        marginLeft="auto"
        display="flex"
        alignItems="center"
        justifyContent="flex-end"
        sx={{ width: "100%" }}
      >
        <Box
          display="flex"
          flexWrap="wrap"
          sx={{
            overflowX: { xs: "auto", md: "visible" },
            "&::-webkit-scrollbar": { height: "8px" },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "rgba(0,0,0,0.2)",
              borderRadius: "4px",
            },
          }}
        >
          <FormControl
            sx={{
              minWidth: { xs: "80px", sm: "100px" },
              "& .MuiInputBase-formControl": { margin: 0 },
              color: "white",
              border: "none",
              flexShrink: 0,
            }}
          >
            <Select
              name="year"
              value={filters?.year}
              onChange={handleChange}
              displayEmpty
              sx={{
                ...selectStyle,
                color: "black",
                borderRadius: "0px",
                backgroundColor: "white",
                border: "none",
                fontSize: { xs: "12px", sm: "14px" },
                margin: "0px",
                width: "auto",
                maxWidth: "100%",
                "& .MuiSelect-select": {
                  padding: "0.5rem 1rem",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  minWidth: 0,
                  width: "auto",
                  maxWidth: "100%",
                },
                "& .MuiTypography-root": {
                  paddingRight: "0.75rem",
                },
                "& .MuiSelect-icon": {
                  color: "black",
                  marginRight: "5px",
                  fontSize: { xs: "20px", sm: "30px" },
                },
                "&:hover": {
                  backgroundColor: "white",
                },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={{ ...menuProps }}
            >
              {yearFilter?.map((item: any) => (
                <MenuItem key={item} value={item} sx={menuStyle}>
                  <Typography
                    sx={{
                      ...menuText,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {formatText(item)}
                  </Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl
            sx={{
              color: "white",
              border: "none",
              "& .MuiInputBase-formControl": { margin: 0 },
              flexShrink: 0,
            }}
          >
            <Select
              value={filters?.group}
              name="group"
              onChange={handleChange}
              displayEmpty
              sx={{
                ...selectStyle,
                maxWidth: { md: "200px" },
                padding: 0,
                color: "black",
                borderRadius: "0px",
                backgroundColor: "white",
                border: "none",
                fontSize: { xs: "12px", sm: "14px" },
                "& .MuiTypography-root": {
                  paddingRight: "0.75rem",
                },
                margin: "0px",
                "& .MuiSelect-icon": {
                  color: "black",
                  marginRight: "5px",
                  fontSize: { xs: "20px", sm: "30px" },
                },
                "&:hover": {
                  backgroundColor: "white",
                },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={{ ...menuProps }}
            >
              <MenuItem value={"focus-group"} sx={menuStyle}>
                <Typography sx={menuText}>Focus-Group Athlete</Typography>
              </MenuItem>
              <MenuItem value={"grassroot"} sx={menuStyle}>
                <Typography sx={menuText}>Grassroot Athlete</Typography>
              </MenuItem>
            </Select>
          </FormControl>
          <FormControl
            sx={{
              minWidth: { xs: "100px", sm: "120px" },
              "& .MuiInputBase-formControl": { margin: 0 },
              color: "white",
              border: "none",
              flexShrink: 0,
            }}
          >
            <Select
              name="ifsc"
              value={filters?.ifsc}
              onChange={handleChange}
              displayEmpty
              sx={{
                ...selectStyle,
                color: "black",
                borderRadius: "0px",
                backgroundColor: "white",
                border: "none",
                fontSize: { xs: "12px", sm: "14px" },
                "& .MuiTypography-root": {
                  paddingRight: "0.75rem",
                },
                margin: "0px",
                "& .MuiSelect-icon": {
                  color: "black",
                  marginRight: "5px",
                  fontSize: { xs: "20px", sm: "30px" },
                },
                "&:hover": {
                  backgroundColor: "white",
                },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={{ ...menuProps }}
            >
              {ifscFilter?.map((item: any) => (
                <MenuItem key={item} value={item} sx={menuStyle}>
                  <Typography sx={menuText}>{formatText(item)}</Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl
            sx={{
              minWidth: { xs: "60px", sm: "80px" },
              "& .MuiInputBase-formControl": { margin: 0 },
              color: "white",
              border: "none",
              flexShrink: 0,
            }}
          >
            <Select
              name="national"
              value={filters?.national}
              onChange={handleChange}
              displayEmpty
              sx={{
                ...selectStyle,
                color: "black",
                backgroundColor: "white",
                "& .MuiTypography-root": {
                  paddingRight: "0.75rem",
                },
                border: "none",
                fontSize: { xs: "12px", sm: "14px" },
                margin: "0px",
                "& .MuiSelect-icon": {
                  color: "black",
                  marginRight: "5px",
                  fontSize: { xs: "20px", sm: "30px" },
                },
                "&:hover": {
                  backgroundColor: "white",
                },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={{ ...menuProps }}
            >
              {nationalFilter?.map((item: any) => (
                <MenuItem key={item} value={item} sx={menuStyle}>
                  <Typography sx={menuText}>{formatText(item)}</Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>
      <Box
        sx={{
          width: "100%",
          maxWidth: "100%",
          marginTop: { xs: "10px", sm: "20px", md: "0px", xl: "0px" },
          height: { xs: "300px", sm: "360px", md: "420px" },
        }}
        mt={3}
      >
        <Line
          data={data}
          options={{
            ...options,
            maintainAspectRatio: false,
            responsive: true,
          }}
          width="100%"
          height="100%"
        />
      </Box>
    </Box>
  );
};

export default LineGraph;
