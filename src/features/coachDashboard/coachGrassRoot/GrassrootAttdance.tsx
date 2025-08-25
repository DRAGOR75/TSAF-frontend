/** @format */

import { Box, FormControl, MenuItem, Select, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import attdance from "/assets/images/attdance.svg";
import { AthleteDetails } from "../../dashboard/types";
import { getAthleteAttdanceReq } from "../services/https";
import { useParams } from "react-router-dom";
const GrassrootAttdance = () => {
  const { id } = useParams();
  const [isSelected, setIsSelected] = useState("academy-climbing");
  const [calendarDataList, setCalendarDataList] = useState<any[]>([]);
  const handleChange = (event: any) => setIsSelected(event.target.value);
  const calendarData = [
    { monthShort: "Jan", monthFull: "January", day: 0 },
    { monthShort: "Feb", monthFull: "February", day: 0 },
    { monthShort: "Mar", monthFull: "March", day: 0 },
    { monthShort: "Apr", monthFull: "April", day: 0 },
    { monthShort: "May", monthFull: "May", day: 0 },
    { monthShort: "Jun", monthFull: "June", day: 0 },
    { monthShort: "Jul", monthFull: "July", day: 0 },
    { monthShort: "Aug", monthFull: "August", day: 0 },
    { monthShort: "Sep", monthFull: "September", day: 0 },
    { monthShort: "Oct", monthFull: "October", day: 0 },
    { monthShort: "Nov", monthFull: "November", day: 0 },
    { monthShort: "Dec", monthFull: "December", day: 0 },
  ];

  const fetchMonthlyTrends = async () => {
    try {
      if (id) {
        const attendanceDataList: AthleteDetails[] =
          await getAthleteAttdanceReq({ session: isSelected }, id);
        const attendanceData = attendanceDataList?.map((val: any) => ({
          totalAttendance: val?.totalAttendance,
          month: val?.month,
        }));

        const updatedCalendar = calendarData.map((item) => {
          const matchedAttendance = attendanceData.find(
            (attendance) =>
              item.monthFull.toLowerCase() === attendance.month.toLowerCase()
          );

          return {
            ...item,
            monthShort: item.monthShort,
            day: matchedAttendance
              ? matchedAttendance.totalAttendance
              : item.day,
          };
        });
        setCalendarDataList(updatedCalendar);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchMonthlyTrends();
  }, [isSelected, id]);
  return (
    <>
      <Box
        sx={{
          bgcolor: "rgba(237, 255, 249, 1)",
          borderRadius: 5,
          height: "auto",
          minHeight: "450px",
          width: "100%",
          border: "1px solid rgba(0, 0, 0, 0.1)",
          boxShadow: "0px 0px 10px 1px rgba(0, 0, 0, 0.1)",
          padding: "15px",
          position: "relative",
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography fontSize="20px" fontWeight={600}>
            Attandence-2024
          </Typography>
          <FormControl sx={{ color: "rgba(237, 255, 249, 1)" }}>
            <Select
              value={isSelected}
              onChange={handleChange}
              displayEmpty
              sx={{
                ...selectStyle,
                color: "black",
                backgroundColor: "rgba(237, 255, 249, 1)",
                maxWidth: 20,
                Width: 20,
                "& .MuiSelect-icon": { color: "black", fontSize: "30px" },
                "&:hover": { backgroundColor: "rgba(237, 255, 249, 1)" },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={menuProps}
            >
              <MenuItem value="academy-climbing" sx={menuStyle}>
                <Typography
                  sx={{
                    ...menuText,
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                  }}
                >
                  Academy Climbing
                </Typography>
              </MenuItem>
              <MenuItem value="massage" sx={menuStyle}>
                <Typography sx={menuText}>Massage</Typography>
              </MenuItem>
              <MenuItem value="physio" sx={menuStyle}>
                <Typography sx={menuText}>Physio</Typography>
              </MenuItem>
              <MenuItem value="s-and-c" sx={menuStyle}>
                <Typography sx={menuText}>S&C</Typography>
              </MenuItem>
            </Select>
          </FormControl>
        </Box>
        <Box display={"flex"} flexWrap={"wrap"} width={"100%"} gap={2} mt={1}>
          {calendarDataList.slice(0, 6).map((item, index) => (
            <Box
              key={index}
              display={"flex"}
              justifyContent={"center"}
              alignItems={"center"}
              flexDirection={"column"}
              gap={1}
              height={"80px"}
              width={"60px"}
              borderRadius={"15px"}
              sx={{
                background:
                  index % 2 !== 0
                    ? "linear-gradient(to bottom, rgba(197, 245, 203, 1), rgba(249, 249, 202, 1))"
                    : "linear-gradient(to bottom, rgba(115, 236, 236, 1), rgba(229, 255, 177, 1))",
              }}
            >
              <Typography variant="h6">{item.monthShort}</Typography>
              <Typography variant="h6">{item.day}</Typography>
            </Box>
          ))}
        </Box>
        <Box
          display={"flex"}
          flexWrap={"wrap"}
          width={"60%"}
          gap={2}
          rowGap={3}
          mt={3}
        >
          {calendarDataList.slice(6).map((item, index) => (
            <Box
              key={index + 6}
              display={"flex"}
              justifyContent={"center"}
              alignItems={"center"}
              flexDirection={"column"}
              gap={1}
              height={"80px"}
              width={"60px"}
              borderRadius={"15px"}
              sx={{
                background:
                  index % 2 !== 0
                    ? "linear-gradient(to bottom, rgba(197, 245, 203, 1), rgba(249, 249, 202, 1))"
                    : "linear-gradient(to bottom, rgba(115, 236, 236, 1), rgba(229, 255, 177, 1))",
              }}
            >
              <Typography variant="h6">{item.monthShort}</Typography>
              <Typography variant="h6">{item.day}</Typography>
            </Box>
          ))}
        </Box>
        <Box width={"48%"} position={"absolute"} top={220} right={10}>
          <img src={attdance} alt="attdance" height={"100%"} width={"90%"} />
        </Box>
      </Box>
    </>
  );
};

export default GrassrootAttdance;
