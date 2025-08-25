/** @format */

import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Box } from "@mui/system";
import { FormControl, MenuItem, Select, Typography } from "@mui/material";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useEffect, useState } from "react";
import { DashboardDetails, formatText } from "../types";
import { getSportAttdanceReq } from "./service/https";

ChartJS.register(ArcElement, Tooltip, Legend);

const SportAttdanceGraph = () => {
  const [group, setGroup] = useState("academy-climbing");
  const [sportAttdanceList, setSportAttdanceList] = useState<any[]>([]);
  const handleChange = (event: any) => {
    setGroup(event.target.value);
  };
  const categories = [
    { label: "Academy Climbing", value: "academy-climbing" },
    { label: "Physio", value: "physio" },
    { label: "Massage", value: "massage" },
    { label: "S and C", value: "s-and-c" },
  ];
  const fetchCentreAttdanceList = async () => {
    try {
      const graphDataList: any = await getSportAttdanceReq(group);

      const attdanceDataList = graphDataList?.map((val: DashboardDetails) => ({
        centre: val?.centre,
        totalAttendance: val?.totalAttendance,
      }));

      setSportAttdanceList(attdanceDataList);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchCentreAttdanceList();
  }, [group]);
  const colorMap: {
    [key: string]: { background: string; hoverBackground: string };
  } = {
    Academy: {
      background: "rgba(246, 141, 43, 1)",
      hoverBackground: "rgba(246, 141, 43, 0.8)",
    },
    Nationalteam: {
      background: "rgba(52, 75, 253, 1)",
      hoverBackground: "rgba(52, 75, 253, 0.8)",
    },
  };
  const dataPoints: number[] = sportAttdanceList.map((item: any) =>
    parseInt(item.totalAttendance, 10)
  );
  const labels: any[] = sportAttdanceList.map((val: any) =>
    formatText(val.centre)
  );

  const data = {
    labels: labels,
    datasets: [
      {
        data: dataPoints,
        backgroundColor: labels.map((label) => colorMap[label].background),
        hoverBackgroundColor: labels.map(
          (label) => colorMap[label].hoverBackground
        ),
        borderWidth: dataPoints.length === 1 ? 0 : 5,
        borderRadius: 10,
      },
    ],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "55%",

    plugins: {
      tooltip: {
        enabled: true,
        callbacks: {
          label: function (tooltipItem: any) {
            return `${tooltipItem.label}: ${tooltipItem.raw}`;
          },
        },
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        titleColor: "white",
        bodyColor: "white",
        borderColor: "rgba(0, 0, 0, 0.8)",
        borderWidth: 1,
        padding: 10,
        cornerRadius: 4,
        caretPadding: 5,

        filter: function (tooltipItem: any) {
          return tooltipItem.raw !== undefined && tooltipItem.raw !== null;
        },
      },
      legend: {
        display: false,
      },
    },
  };

  return (
    <Box
      display={"flex"}
      flexDirection={"column"}
      width={"100%"}
      position={"relative"}
      mb={1}
      sx={{
        bgcolor: "white",
        borderRadius: 5,
        height: "470px",
        minHeight: "470px",
        border: "1px solid rgb(0,0,0,0.1)",
        boxShadow: "0px 0px 10px 1px rgb(0,0,0,0.1)",
      }}
    >
      <Box marginLeft={"auto"}>
        <FormControl
          sx={{
            minWidth: "170px",
            color: "white",
            border: "none",
          }}
        >
          <Select
            value={group}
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
            MenuProps={{ ...menuProps }}
          >
            {categories?.map((category) => (
              <MenuItem
                key={category.value}
                value={category.value}
                sx={menuStyle}
              >
                <Typography sx={{ ...menuText }}>{category.label}</Typography>
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        width={"100%"}
        mt={1}
        mb={2}
      >
        <Box
          sx={{
            height: "250px",
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Doughnut data={data} options={options} />
        </Box>
      </Box>
      <Box
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
        flexWrap={"wrap"}
        columnGap={4}
        height={"100%"}
      >
        <Box display={"flex"} alignItems={"center"} mb={3}>
          <Box
            sx={{
              height: "16px",
              width: "16px",
              borderRadius: "100px",
              backgroundColor: "rgba(52, 75, 253, 1)",
              marginRight: "8px",
            }}
          />
          <Typography color={"rgba(31, 31, 31, 0.7)"}>Nationalteam</Typography>
        </Box>
        <Box display={"flex"} alignItems={"center"} mb={2}>
          <Box
            sx={{
              height: "16px",
              width: "16px",
              borderRadius: "100px",
              backgroundColor: "rgba(246, 141, 43, 1)",
              marginRight: "8px",
            }}
          />
          <Typography color={"rgba(31, 31, 31, 0.7)"}>Academy</Typography>
        </Box>

        {/* <Box display={"flex"} alignItems={"center"} mb={2}>
          <Box
            sx={{
              height: "16px",
              width: "16px",
              borderRadius: "100px",
              backgroundColor: "rgba(244, 167, 157, 1)",
              marginRight: "8px",
            }}
          />
          <Typography color={"rgba(31, 31, 31, 0.7)"}>Centre 3 - 30</Typography>
        </Box>
        <Box display={"flex"} alignItems={"center"} mb={2}>
          <Box
            sx={{
              height: "16px",
              width: "16px",
              borderRadius: "100px",
              backgroundColor: "rgba(250, 137, 139, 1)",
              marginRight: "8px",
            }}
          />
          <Typography color={"rgba(31, 31, 31, 0.7)"}>Centre 4 - 15</Typography>
        </Box>

        <Box display={"flex"} alignItems={"center"} mb={2}>
          <Box
            sx={{
              height: "16px",
              width: "16px",
              borderRadius: "100px",
              backgroundColor: "rgba(73, 166, 119, 1)",
              marginRight: "8px",
            }}
          />
          <Typography color={"rgba(31, 31, 31, 0.7)"}>Centre 5 - 15</Typography>
        </Box> */}
      </Box>
    </Box>
  );
};

export default SportAttdanceGraph;
