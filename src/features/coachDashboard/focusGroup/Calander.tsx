/** @format */

import React, { useEffect, useState } from "react";
import { Box, Typography, Tabs, Tab } from "@mui/material";
import calander from "/assets/images/calander.svg";
import { AthleteDetails } from "../../dashboard/types";
import { getAthleteAttdanceReq } from "../services/https";
import { useParams } from "react-router-dom";
import { monthMapping } from "../../hooks/UseMonthlyFilter";

const Calendar = () => {
  const [tabValue, setTabValue] = useState("one");
  const [calendarDataList, setCalendarDataList] = useState<any[]>([]);
  const [label, setLabel] = useState("academy-climbing");
  const { id } = useParams();
  const handleTabChange = (
    _event: any,
    newValue: React.SetStateAction<string>
  ) => {
    setTabValue(newValue);

    switch (newValue) {
      case "one":
        setLabel("academy-climbing");
        break;
      case "two":
        setLabel("physio");
        break;
      case "three":
        setLabel("s-and-c");
        break;
      case "four":
        setLabel("massage");
        break;
      default:
        setLabel("academy-climbing");
    }
  };

  const calendarData = [
    {
      monthFull: "January",
      monthShort: "Jan",
      day: 0,
      color1: "rgba(254, 223, 223, 1)",
      color2: "rgba(216, 170, 185, 1)",
    },
    {
      monthFull: "February",
      monthShort: "Feb",
      day: 0,
      color1: "rgba(244, 254, 223, 1)",
      color2: "rgba(205, 222, 169, 1)",
    },
    {
      monthFull: "March",
      monthShort: "Mar",
      day: 0,
      color1: "rgba(254, 223, 223, 1)",
      color2: "rgba(216, 170, 185, 1)",
    },
    {
      monthFull: "April",
      monthShort: "Apr",
      day: 0,
      color1: "rgba(244, 254, 223, 1)",
      color2: "rgba(205, 222, 169, 1)",
    },
    {
      monthFull: "May",
      monthShort: "May",
      day: 0,
      color1: "rgba(223, 223, 254, 1)",
      color2: "rgba(179, 179, 227, 1)",
    },
    {
      monthFull: "June",
      monthShort: "Jun",
      day: 0,
      color1: "rgba(223, 254, 223, 1)",
      color2: "rgba(180, 223, 180, 1)",
    },
    {
      monthFull: "July",
      monthShort: "Jul",
      day: 0,
      color1: "rgba(223, 223, 254, 1)",
      color2: "rgba(179, 179, 227, 1)",
    },
    {
      monthFull: "August",
      monthShort: "Aug",
      day: 0,
      color1: "rgba(223, 254, 223, 1)",
      color2: "rgba(180, 223, 180, 1)",
    },
    {
      monthFull: "September",
      monthShort: "Sep",
      day: 0,
      color1: "rgba(204, 255, 238, 1)",
      color2: "rgba(149, 215, 194, 1)",
    },
    {
      monthFull: "October",
      monthShort: "Oct",
      day: 0,
      color1: "rgba(223, 244, 254, 1)",
      color2: "rgba(158, 193, 210, 1)",
    },
    {
      monthFull: "November",
      monthShort: "Nov",
      day: 0,
      color1: "rgba(204, 255, 238, 1)",
      color2: "rgba(149, 215, 194, 1)",
    },
    {
      monthFull: "December",
      monthShort: "Dec",
      day: 0,
      color1: "rgba(223, 244, 254, 1)",
      color2: "rgba(158, 193, 210, 1)",
    },
  ];

  const fetchMonthlyTrends = async () => {
    try {
      if (id) {
        const attendanceDataList: AthleteDetails[] =
          await getAthleteAttdanceReq({ session: label }, id);
        const attendanceData = attendanceDataList?.map((val: any) => ({
          totalAttendance: val?.totalAttendance,
          month: monthMapping[val?.month - 1],
        }));

        const updatedCalendar = calendarData.map((item) => {
          const matchedAttendance: any = attendanceData.find(
            (attendance) =>
              item.monthFull.toLowerCase() === attendance.month.toLowerCase()
          );

          return {
            ...item,
            monthShort: item.monthShort,
            day: matchedAttendance
              ? matchedAttendance.totalAttendance
              : item.day,
            total: matchedAttendance?.availableAttendance
              ? matchedAttendance?.availableAttendance
              : 0,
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
  }, [label, id]);
  return (
    <>
      <Box
        display={"flex"}
        sx={{
          bgcolor: "white",
          borderRadius: 5,
          height: "auto",
          minHeight: "162px",
          width: "100%",
          border: "1px solid rgba(0, 0, 0, 0.1)",
          boxShadow: "0px 0px 10px 1px rgba(0, 0, 0, 0.1)",
          padding: "10px 15px 0px 20px",
        }}
      >
        <Box display="flex" flexWrap="wrap" width={"70%"}>
          <Box mb={2} width={"100%"}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              textColor="primary"
              indicatorColor="primary"
              aria-label="Academy Climbing"
              sx={{ width: "100%" }}
            >
              <Tab
                value="one"
                label="Academy Climbing"
                sx={{
                  fontWeight: tabValue === "one" ? "bold" : "normal",
                  color: "rgba(31, 31, 31, 1)",
                  padding: 0,
                  width: "20%",
                }}
              />
              <Tab
                value="two"
                label="Physio"
                sx={{
                  fontWeight: tabValue === "two" ? "bold" : "normal",
                  color: "rgba(31, 31, 31, 1)",
                  padding: 0,
                }}
              />
              <Tab
                value="three"
                label="S & C"
                sx={{
                  fontWeight: tabValue === "three" ? "bold" : "normal",
                  color: "rgba(31, 31, 31, 1)",
                  padding: 0,
                }}
              />
              <Tab
                value="four"
                label="Massage"
                sx={{
                  fontWeight: tabValue === "four" ? "bold" : "normal",
                  color: "rgba(31, 31, 31, 1)",
                  padding: 0,
                }}
              />
            </Tabs>
          </Box>
          <Box
            width={"100%"}
            display={"flex"}
            flexWrap={"wrap"}
            columnGap={4}
            rowGap={2}
            mb={3}
          >
            {calendarDataList.map((item, index) => (
              <Box
                key={index}
                display="flex"
                alignItems="center"
                justifyContent={"space-between"}
                height={"55px"}
                width={"150px"}
                borderRadius="50px"
                border="1px solid"
                borderColor={item.color1}
                padding={2}
                bgcolor={item.color1}
              >
                <Typography variant="h6">{item.monthShort}</Typography>
                <Box
                  height={"45px"}
                  width={"45px"}
                  bgcolor={item.color2}
                  borderRadius={"50px"}
                  display={"flex"}
                  justifyContent={"center"}
                  alignItems={"center"}
                  color={"white"}
                  fontWeight={600}
                >
                  {tabValue === "one" ? (
                    <Typography variant="h6">{item.day}</Typography>
                  ) : (
                    <Typography variant="h6">
                      {item.day}&nbsp;/&nbsp;{item.total}
                    </Typography>
                  )}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
        <Box width={"30%"}>
          <img src={calander} alt="calandersvg" height={"100%"} width={"90%"} />
        </Box>
      </Box>
    </>
  );
};

export default Calendar;
