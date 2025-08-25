import { Box, FormControl, MenuItem, Select, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  getAllCentreFromMonthlyCompReq,
  getMonthlyTrendsByCentreReq,
  getyearAndMonthFilterFromMonthlyComp,
} from "./service/https";
import { monthMapping } from "../../hooks/UseMonthlyFilter";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { formatText } from "../types";
import { convertMilliseconds } from "../../../utils";
import { getAthletePerformanceFilterReq } from "../overview/services/http";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const MonthlyTrend = () => {
  const compType = [
    { value: "bouldering", label: "Bouldering" },
    { value: "leadHold", label: "Lead Hold" },
    { value: "speedTime", label: "Speed Time" },
  ];
  const groups = [
    { value: "academy", label: "Academy" },
    { value: "grassroot", label: "Grassroot" },
    { value: "focus-group", label: "Focus Group" },
  ];
  const [nationalFilter, setNationalFilter] = useState<string[]>([]);
  const [ifscFilter, setIfscFilter] = useState<string[]>([]);
  const [filters, setFilters] = useState<{
    ifsc: string;
    national: string;
  }>({
    ifsc: "",
    national: "",
  });
  const [monthlyData, setMonthlyData] = useState<any[]>([]);
  const [yearArr, setyearArr] = useState([]);
  const [centreArr, setCentreArr] = useState([]);
  const [currentYear, setCurrentYear] = useState(-1);
  const [currentCentre, setCurrentCentre] = useState("");
  const [currentCompType, setCurrentCompType] = useState(compType[0].value);
  const [currentGroup, _setCurrentGroup] = useState(groups[2].value);
  const [graph, setGraph] = useState<any>({});
  const fetchAthletePerformanceFilterList = async () => {
    try {
      const athletePerformanceList: any = await getAthletePerformanceFilterReq(
        {}
      );

      const ifsc = athletePerformanceList.ifsc.filter((val: string) => val);
      const national = athletePerformanceList.national.filter(
        (val: string) => val
      );

      setIfscFilter(ifsc);
      setNationalFilter(national);

      if (!filters.ifsc || !filters.national) {
        setFilters({
          ifsc: ifsc[0],
          national: national[0],
        });
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchAthletePerformanceFilterList();
  }, [currentGroup]);

  const getFilter = async () => {
    try {
      const res = await getyearAndMonthFilterFromMonthlyComp();
      const year = res.years.sort().reverse();
      setyearArr(year);
      setCurrentYear(year[0]);
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  const getCentres = async () => {
    try {
      const res = await getAllCentreFromMonthlyCompReq();
      setCentreArr(res.centre);
      setCurrentCentre(res.centre[0]);
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  const handleFetchMonthlyCompData = async () => {
    try {
      const res = await getMonthlyTrendsByCentreReq({
        year: currentYear,
        centre: currentCentre,
        group: currentGroup,
        compType: currentCompType,
        ...filters,
      });
      if (currentCompType === "bouldering") {
        setMonthlyData(
          res.map((val: any) => ({
            ...val,
            attempt: val.bouldering.includes("/")
              ? -Number(val.bouldering.split("/")[0]) * 10
              : Number(val.bouldering) !== 0
              ? -1 * 10
              : 0,
            topPos: Number(
              val.bouldering.split("/")[val.bouldering.split("/").length - 1]
            ),
          }))
        );
      } else {
        setMonthlyData(res);
      }
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  useEffect(() => {
    getFilter();
    getCentres();
  }, []);

  useEffect(() => {
    if (
      currentCentre &&
      currentYear &&
      currentCompType &&
      filters?.ifsc &&
      filters?.national
    ) {
      handleFetchMonthlyCompData();
    }
  }, [currentCentre, currentYear, currentCompType, filters]);

  const getGraphData = () => {
    if (currentCompType === "bouldering") {
      const labels = monthlyData.map((month: any) => monthMapping[month.month]);
      const data = {
        labels: labels,
        datasets: [
          {
            label: "Attempts",
            data: monthlyData.map((monthly: any) => monthly.attempt),
            backgroundColor: "#ffb1c1de", // Color for attempts
            borderColor: "rgb(241, 31, 73)", // Color for attempts
            borderWidth: 2,
            borderRadius: 12,
            barThickness: 50,
          },
          {
            label: "Top Position",
            data: monthlyData.map((monthly: any) => monthly.topPos),
            backgroundColor: "#9ad0f5de", // Color for top position
            borderColor: "rgb(10, 123, 199)",
            borderWidth: 2,
            borderRadius: 12,
            barThickness: 50,
          },
        ],
      };

      const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            stacked: true,
            grid: { display: false },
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
              color: "rgb(0,0,0,0.8)",
              text: "Score",
              font: {
                size: 14,
              },
            },
            ticks: {
              max:
                Math.max(
                  ...monthlyData.map((monthly: any) => monthly.attempt),
                  ...monthlyData.map((monthly: any) => monthly.topPos)
                ) + 100,
              min:
                Math.min(
                  ...monthlyData.map((monthly: any) => monthly.attempt),
                  ...monthlyData.map((monthly: any) => monthly.topPos)
                ) + 100,
              stepSize: 50,
            },
            stacked: true,
            beginAtZero: true,
            grid: {
              borderColor: "rgba(52, 75, 253, 1)",
            },
          },
        },
        plugins: {
          legend: { display: true, position: "top" },
          tooltip: {
            callbacks: {
              title: () => "", // Hides the default title
              label: (tooltipItem: {
                dataIndex: any;
                dataset: { label: string };
                raw: any;
              }) => {
                const datasetLabel = tooltipItem.dataset.label || "";
                const value = tooltipItem.raw;

                // Customizing each tooltip label based on dataset
                if (datasetLabel === "Attempts") {
                  return `Attempts: ${Math.abs(value) / 10}`;
                } else if (datasetLabel === "Top Position") {
                  return `Score: ${value}`;
                }
                return "";
              },
              footer: (tooltipItems: { dataIndex: any }[]) => {
                const dataIndex = tooltipItems[0].dataIndex;
                const popOverVal: any = monthlyData[dataIndex];
                return `Attempts: ${
                  Math.abs(popOverVal.attempt) / 10
                }, Score: ${popOverVal.topPos},Athlete: ${
                  monthlyData[dataIndex].athleteName
                }`;
              },
            },
          },
        },
      };

      return { data, options };
    } else if (currentCompType === "speedTime") {
      const labels = monthlyData.map((month: any) => monthMapping[month.month]);
      const speedTimeArr: any[] = monthlyData.map(
        (speedData: any) => speedData.speedTimeMs
      );
      const maxSpeedTime = Math.max(...speedTimeArr);
      const reversedSpeedTimeArr = speedTimeArr.map(val => maxSpeedTime - val);

      const data = {
        labels: labels,
        datasets: [
          {
            label: "Time",
            data: reversedSpeedTimeArr,
            borderColor: "#1ce788",
            backgroundColor: "rgba(19, 236, 135, 0.2)", // Color for attempts
            fill: true,
            borderWidth: 1,
            borderRadius: 5,
            barThickness: 50,
          },
        ],
      };

      const options = {
        responsive: true,
        maintainAspectRatio: true,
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
              text: "Speed Time",
              color: "rgb(0,0,0,0.8)",
              font: {
                size: 14,
              },
            },
            reverse: false, // Reverse the y-axis
            ticks: {
              stepSize: maxSpeedTime / 2,
              callback: function (value: any) {
                return convertMilliseconds(maxSpeedTime - value);
              },
            },
          },
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            callbacks: {
              label: (tooltipItem: {
                dataIndex: any;
                dataset: { label: string };
                raw: any;
              }) => {
                const dataIndex = tooltipItem.dataIndex;
                return `Time: ${monthlyData[dataIndex]?.speedTime}`;
              },
              footer: (tooltipItems: { dataIndex: any }[]) => {
                const dataIndex = tooltipItems[0].dataIndex;
                return `Athlete: ${monthlyData[dataIndex].athleteName}`;
              },
            },
          },
        },
      };

      return { data, options };
    } else if (currentCompType === "leadHold") {
      const labels = monthlyData.map((month: any) => monthMapping[month.month]);
      const leadTimeArr: any[] = monthlyData.map(
        (speedData: any) => -(Number(speedData.leadTimeMs) / 20000)
      );
      const stepSize = Number(
        Math.max(
          ...leadTimeArr,
          ...monthlyData.map((monthly: any) => Number(monthly.leadHold))
        ).toFixed(0)
      );
      const data = {
        labels: labels,
        datasets: [
          {
            type: "bar",
            label: "Hold",
            data: monthlyData.map((monthly: any) => Number(monthly.leadHold)),
            backgroundColor: "#ffb1c1de", // Color for attempts
            borderColor: "#ff5c8a", // Border color for attempts
            borderWidth: 2,
            borderRadius: 12,
            barThickness: 50,
          },
          {
            type: "bar",
            label: "Time",
            data: leadTimeArr,
            backgroundColor: "#9d34ff", // Color for attempts
            borderColor: "#9728ff", // Border color for attempts
            borderWidth: 2,
            borderRadius: 12,
            barThickness: 50,
          },
        ],
      };

      const options = {
        responsive: true,

        maintainAspectRatio: false,
        scales: {
          x: {
            stacked: true,
            grid: { display: false },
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
              color: "rgb(0,0,0,0.8)",
              text: "Score",
              font: {
                size: 14,
              },
            },
            ticks: {
              callback: function (value: any) {
                if (value > 0) {
                  return "MAX SCORE";
                } else if (value === 0) {
                  return "MIN SCORE & TIME";
                } else if (value < 0) {
                  return "MAX TIME";
                } else {
                  return value;
                }
              },
              max:
                Math.max(
                  ...monthlyData.map((monthly: any) =>
                    Number(monthly.leadHold)
                  ),
                  ...leadTimeArr
                ) + 500,
              min:
                Math.min(
                  ...leadTimeArr,
                  ...monthlyData.map((monthly: any) => Number(monthly.leadHold))
                ) - 500,
              stepSize: stepSize,
            },
            stacked: true,
            beginAtZero: true,
            grid: {
              borderColor: "rgba(52, 75, 253, 1)",
            },
          },
        },
        plugins: {
          legend: { display: true, position: "top" },

          tooltip: {
            callbacks: {
              title: () => "", // Hides the default title
              label: (tooltipItem: {
                dataIndex: any;
                dataset: { label: string };
                raw: any;
              }) => {
                const datasetLabel = tooltipItem.dataset.label || "";
                const value = tooltipItem.raw;

                if (datasetLabel === "Hold") {
                  return `Hold: ${Math.abs(value) / 10}`;
                } else if (datasetLabel === "Time") {
                  const dataIndex = tooltipItem.dataIndex;
                  const leadTime = monthlyData[dataIndex]?.leadTimeMs;
                  return `Time: ${convertMilliseconds(leadTime)}`;
                }
                return "";
              },

              footer: (tooltipItems: { dataIndex: any }[]) => {
                const dataIndex = tooltipItems[0].dataIndex;
                const popOverVal: any = monthlyData[dataIndex];
                return `Hold: ${
                  popOverVal.leadHold
                }, Time: ${convertMilliseconds(
                  popOverVal.leadTimeMs
                )} ,Athlete: ${monthlyData[dataIndex].athleteName}`;
              },
            },
          },
        },
      };

      return { data, options };
    }
  };

  useEffect(() => {
    const graphData = getGraphData();
    setGraph(graphData);
  }, [monthlyData]);

  return (
    <>
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        sx={{
          bgcolor: "white",
          borderRadius: 5,
          height: "310px",
          width: "100%",
          border: "1px solid rgba(0, 0, 0, 0.1)",
          boxShadow: "0px 0px 10px 1px rgba(0, 0, 0, 0.1)",
          padding: "5px 20px",
        }}
      >
        <Box
          display={"flex"}
          justifyContent={"end"}
          width={"100%"}
          flexWrap={"wrap"}
        >
          {yearArr.length > 0 && (
            <FormControl
              sx={{
                minWidth: { xs: "80px", sm: "80px" },
                "& .MuiInputBase-formControl": { margin: 0 },
                color: "white",
                border: "none",
                flexShrink: 0,
              }}
            >
              <Select
                displayEmpty
                value={currentYear}
                sx={{
                  ...selectStyle,
                  color: "black",
                  borderRadius: "0px",
                  padding: "0px 5px",
                  maxWidth: "150px",
                  marginX: "0px",
                  backgroundColor: "white",
                  border: "none",
                  fontSize: "16px",
                  "& p": { fontSize: "16px" },
                  "& .MuiSelect-icon": {
                    color: "black",
                    marginRight: "5px",
                    fontSize: "30px",
                  },
                  "&:hover": {
                    backgroundColor: "white",
                  },
                }}
                IconComponent={KeyboardArrowDownIcon}
                MenuProps={menuProps}
                onChange={(e: any) => setCurrentYear(e.target.value)}
              >
                {yearArr?.map(year => (
                  <MenuItem key={year} value={year} sx={menuStyle}>
                    <Typography sx={{ ...menuText }}>
                      {formatText(year)}
                    </Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
          {compType.length > 0 && (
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
                displayEmpty
                value={currentCompType}
                sx={{
                  ...selectStyle,
                  color: "black",
                  borderRadius: "0px",
                  padding: "0px 6 px",
                  width: "auto",
                  minWidth: "80px",
                  maxWidth: "fit-content",
                  marginX: "0px",
                  backgroundColor: "white",
                  border: "none",
                  fontSize: "16px",
                  "& p": { fontSize: "16px" },
                  "& .MuiSelect-icon": {
                    color: "black",
                    marginRight: "5px",
                    fontSize: "30px",
                  },
                  "&:hover": {
                    backgroundColor: "white",
                  },
                }}
                IconComponent={KeyboardArrowDownIcon}
                MenuProps={menuProps}
                onChange={(e: any) => setCurrentCompType(e.target.value)}
              >
                {compType?.map(comp => (
                  <MenuItem key={comp.value} value={comp.value} sx={menuStyle}>
                    <Typography sx={{ ...menuText }}>
                      {formatText(comp.label)}
                    </Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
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
              onChange={e => setFilters({ ...filters, ifsc: e.target.value })}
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
              onChange={e =>
                setFilters({ ...filters, national: e.target.value })
              }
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
          {centreArr.length > 0 && (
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
                displayEmpty
                value={currentCentre}
                sx={{
                  ...selectStyle,
                  color: "black",
                  borderRadius: "0px",
                  padding: "0px 6 px",
                  width: "auto",
                  minWidth: "80px",
                  maxWidth: "fit-content",
                  marginX: "0px",
                  backgroundColor: "white",
                  border: "none",
                  fontSize: "16px",
                  "& p": { fontSize: "16px" },
                  "& .MuiSelect-icon": {
                    color: "black",
                    marginRight: "5px",
                    fontSize: "30px",
                  },
                  "&:hover": {
                    backgroundColor: "white",
                  },
                }}
                IconComponent={KeyboardArrowDownIcon}
                MenuProps={menuProps}
                onChange={(e: any) => setCurrentCentre(e.target.value)}
              >
                {centreArr?.map(centre => (
                  <MenuItem key={centre} value={centre} sx={menuStyle}>
                    <Typography sx={{ ...menuText }}>
                      {formatText(centre)}
                    </Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        </Box>
        <Box height={200} width={"100%"}>
          {graph?.data && currentCompType === "bouldering" && (
            <Bar data={graph.data} options={graph.options} />
          )}
          {graph?.data && currentCompType === "speedTime" && (
            <Bar data={graph.data} options={graph.options} />
          )}

          {graph?.data && currentCompType === "leadHold" && (
            <Bar data={graph.data} options={graph.options} />
          )}
        </Box>
      </Box>
    </>
  );
};

export default MonthlyTrend;
