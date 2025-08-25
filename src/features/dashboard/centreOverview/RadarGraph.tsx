import { useEffect, useState } from "react";
import { Chart as ChartJS, Tooltip, Legend } from "chart.js";
import { Box } from "@mui/system";
import { FormControl, MenuItem, Select, Typography } from "@mui/material";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  getAllCentreFRomWeeklyCompReq,
  getCentreWeeklyRadarReq,
} from "./service/https";
import { getgrassRootMonthAndYearFilterReq } from "../grassroot/service/http";
import { formatText } from "../types";
import { Radar } from "react-chartjs-2";

import { RadialLinearScale, PointElement, LineElement, Filler } from "chart.js";
import { monthMapping } from "../../hooks/UseMonthlyFilter";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const RadarGraph: React.FC = () => {
  const [years, setYears] = useState<any[]>([]);
  const [months, setMonth] = useState<any[]>([]);
  const [filter, setFilter] = useState<any>({
    year: 0,
    radarType: "monthly",
    month: -1,
  });
  const [selectedCentre, setSelectedCentre] = useState<string[]>([]);
  const [allCentre, setAllCentre] = useState<any[]>([]);
  const [graphData, setGraphData] = useState<any[]>([]);
  const radarType = [
    { label: "Weekly", value: "weekly" },
    { label: "Monthly", value: "monthly" },
  ];
  const fetchAllCentre = async () => {
    try {
      const centreList: any[] = await getAllCentreFRomWeeklyCompReq();
      setAllCentre([...centreList]);
      setSelectedCentre([centreList[0]]);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchAllYearAndDate = async () => {
    try {
      const yearsFilter: { years: any[]; months: any[] } =
        await getgrassRootMonthAndYearFilterReq();
      setYears(yearsFilter?.years.sort().reverse());
      setMonth(yearsFilter?.months.sort().reverse());
      setFilter({
        ...filter,
        year: yearsFilter?.years[0],
        month: yearsFilter?.months[0],
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAllCentre();
    fetchAllYearAndDate();
  }, []);

  useEffect(() => {
    if (filter?.year && filter?.radarType) {
      handleFetchRadarGraphDetails(filter);
    }
  }, [filter, selectedCentre]);

  const handleFetchRadarGraphDetails = async (filterVal: any) => {
    try {
      const res = await getCentreWeeklyRadarReq(filterVal, {
        centres: selectedCentre,
      });
      setGraphData(res);
    } catch (error) {
      console.log("ERROR:", error);
    }
  };

  const chartOptions: any = {
    responsive: true,
    plugins: {
      legend: {
        position: "left",
      },
    },
    scales: {
      r: {
        beginAtZero: true,
        min: 0,
        max: Math.max(
          ...graphData.map(data =>
            Math.max(
              ...data[Object.keys(data)[0]].map(
                (val: { totalPoint: any }) => val.totalPoint
              )
            )
          )
        ),
        grace: "10%",
        ticks: {
          stepSize: 900,
          backdropColor: "transparent",
        },
        grid: {
          color: "#c1c1c1",
          lineWidth: 1,
        },
      },
    },
  };

  const labels = graphData[0]
    ? graphData[0][Object.keys(graphData[0])[0]].map(
        (val: any) => val.competitionDate || monthMapping[val.month]
      )
    : [];

  const generateUniqueRandomColor = (usedColors: string[]) => {
    let color;
    do {
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);
      const a = 0.2 + Math.random() * 0.5; // Set opacity between 0.2 and 0.7
      color = `rgba(${r}, ${g}, ${b}, ${a})`;
    } while (usedColors.includes(color)); // Keep generating until a unique color is found

    usedColors.push(color); // Add the new color to the list of used colors
    return color;
  };
  const chartData = graphData.map(data => {
    const usedColors: string[] = []; // To store already used colors
    return {
      label: Object.keys(data)[0],
      data: data[Object.keys(data)[0]].map((val: any) => val?.totalPoint),
      borderWidth: 1,
      backgroundColor: generateUniqueRandomColor(usedColors), // Set unique background color
      borderColor: generateUniqueRandomColor(usedColors), // Set unique border color
    };
  });

  const data = {
    labels,
    datasets: chartData,
  };

  return (
    <Box
      bgcolor={"white"}
      width={"100%"}
      mr={"10%"}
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
        {allCentre.length > 0 && (
          <FormControl
            sx={{
              minWidth: "80px",
              width: "auto",
              maxWidth: "270px",
              color: "white",
              border: "none",
              "& .MuiInputBase-formControl": {
                margin: "7px 0px",
              },
            }}
          >
            <Select
              labelId="demo-multiple-chip-label"
              id="demo-multiple-chip"
              displayEmpty
              value={[...selectedCentre]}
              multiple
              sx={{
                ...selectStyle,
                color: "black",
                borderRadius: "0px",
                padding: "0px 5px",
                backgroundColor: "white",
                border: "none",
                fontSize: "16px",
                "& p": { fontSize: "16px" },
                "& .MuiSelect-icon": {
                  color: "black",
                  fontSize: "30px",
                },
                "&:hover": {
                  backgroundColor: "white",
                },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={menuProps}
              renderValue={selected => {
                if (selected.length === 0) {
                  return <em>Placeholder</em>;
                }
                return selected.join(", ");
              }}
              onChange={(e: any) => {
                setSelectedCentre([...e.target.value]);
              }}
            >
              {allCentre?.map(centre => (
                <MenuItem key={centre} value={centre} sx={menuStyle}>
                  <Typography sx={{ ...menuText }}>
                    {formatText(centre)}
                  </Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        <FormControl
          sx={{
            minWidth: "130px",
            color: "white",
            border: "none",
            "& .MuiInputBase-formControl": {
              margin: "7px 0px",
            },
          }}
        >
          <Select
            displayEmpty
            value={filter.radarType}
            sx={{
              ...selectStyle,
              color: "black",
              borderRadius: "0px",
              padding: "0px 0px",
              marginX: "0px",
              backgroundColor: "white",
              border: "none",
              fontSize: "16px",
              width: "130px",
              "& p": { fontSize: "16px", paddingRight: "0px !important" },
              "& .MuiSelect-icon": {
                color: "black",
                marginLeft: "5px",
                fontSize: "30px",
              },
              "&:hover": {
                backgroundColor: "white",
              },
            }}
            IconComponent={KeyboardArrowDownIcon}
            MenuProps={menuProps}
            onChange={(e: any) =>
              setFilter({ ...filter, radarType: e.target.value })
            }
          >
            {radarType?.map(val => (
              <MenuItem key={val.value} value={val.value} sx={menuStyle}>
                <Typography sx={{ ...menuText }}>
                  {formatText(val.label as string)}
                </Typography>
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        {months.length > 0 && filter?.radarType === "weekly" && (
          <FormControl
            sx={{
              minWidth: "100px",
              color: "white",
              border: "none",
              "& .MuiInputBase-formControl": {
                margin: "7px 0px",
              },
            }}
          >
            <Select
              displayEmpty
              value={filter.month}
              sx={{
                ...selectStyle,
                color: "black",
                borderRadius: "0px",
                padding: "0px 5px",
                minWidth: "100px",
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
              onChange={(e: any) =>
                setFilter({ ...filter, month: e.target.value })
              }
            >
              {months
                ?.sort((a, b) => a - b)
                .map(month => (
                  <MenuItem key={month} value={month} sx={menuStyle}>
                    <Typography sx={{ ...menuText }}>
                      {formatText(monthMapping[month] as string).slice(0, 3)}
                    </Typography>
                  </MenuItem>
                ))}
            </Select>
          </FormControl>
        )}
        {years.length > 0 && (
          <FormControl
            sx={{
              minWidth: "95px",
              color: "white",
              border: "none",
              "& .MuiInputBase-formControl": {
                margin: "7px 0px",
              },
            }}
          >
            <Select
              displayEmpty
              value={filter.year}
              sx={{
                ...selectStyle,
                color: "black",
                borderRadius: "0px",
                padding: "0px 5px",
                maxWidth: "150px",
                minWidth: "95px",
                marginX: "0px",
                backgroundColor: "white",
                border: "none",
                fontSize: "16px",
                "& p": { fontSize: "16px", width: "50px" },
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
              onChange={(e: any) =>
                setFilter({ ...filter, year: e.target.value })
              }
            >
              {years?.map(centre => (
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
      <Box
        sx={{
          position: "relative",
          height: "400px",
          overflow: "hidden",
        }}
      >
        <Box
          position={"absolute"}
          width={"100%"}
          top={-100}
          left={0}
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="600px"
          mt={0}
          sx={{}}
        >
          {graphData.length > 0 ? (
            <Radar
              data={data}
              options={chartOptions}
              className="radar-chart"
              style={{ height: "550px", width: "550px" }}
            />
          ) : (
            <Typography variant="h6" color="textSecondary">
              No data available for the selected criteria.
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
};
export default RadarGraph;
