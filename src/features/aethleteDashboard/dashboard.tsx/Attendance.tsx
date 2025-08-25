/** @format */

import { useEffect, useState } from "react";
import {
  FormControl,
  MenuItem,
  Select,
  Typography,
  Box,
  Tooltip,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { useParams } from "react-router-dom";
import { AthleteDetails } from "../../dashboard/types";
import { getAthleteAttdanceReq } from "../../coachDashboard/services/https";
import { monthMapping } from "../../hooks/UseMonthlyFilter";
import CountUp from "react-countup";
import { getAttendanceFilterListReq } from "../../dashboard/academy/service/http";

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

const Attendance = () => {
  const { id } = useParams();
  const [isSelected, setIsSelected] = useState("academy-climbing");
  const [calendarDataList, setCalendarDataList] = useState<any[]>([]);
  const handleChange = (event: any) => setIsSelected(event.target.value);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(6);
  const [yearArr, setYearArr] = useState<any[]>([]);
  const [selectedYear, setSelectedYear] = useState<any>(
    new Date().getFullYear()
  );

  const fetchYearFilter = async () => {
    try {
      const res = await getAttendanceFilterListReq();

      setYearArr(res?.year);
    } catch (error) {
      console.log("error", error);
    }
  };
  const fetchMonthlyTAttendance = async () => {
    try {
      if (id) {
        const attendanceDataList: AthleteDetails[] =
          await getAthleteAttdanceReq(
            { session: isSelected, year: selectedYear },
            id
          );
        const attendanceData = attendanceDataList?.map((val: any) => ({
          totalAttendance: val?.totalAttendance,
          month: monthMapping[val?.month],
        }));

        const updatedCalendar = calendarData.map(item => {
          const matchedAttendance = attendanceData.find(
            attendance =>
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
    fetchMonthlyTAttendance();
  }, [isSelected, id, selectedYear]);
  useEffect(() => {
    const updateItemsToShow = () => {
      if (window.innerWidth > 1700) {
        setItemsToShow(6);
      } else if (window.innerWidth > 1500) {
        setItemsToShow(5);
      } else if (window.innerWidth > 1300) {
        setItemsToShow(4);
      } else if (window.innerWidth > 1000) {
        setItemsToShow(3);
      } else {
        setItemsToShow(8);
      }
    };
    updateItemsToShow();
    fetchYearFilter();
    window.addEventListener("resize", updateItemsToShow);
    return () => {
      window.removeEventListener("resize", updateItemsToShow);
    };
  }, []);
  const handleNext = () => {
    setCurrentIndex(prevIndex =>
      Math.min(prevIndex + itemsToShow, calendarDataList.length - 1)
    );
  };

  const handlePrev = () => {
    setCurrentIndex(prevIndex => Math.max(prevIndex - itemsToShow, 0));
  };
  return (
    <>
      <Box
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
        flexDirection={"column"}
        sx={{
          bgcolor: "white",
          borderRadius: 5,
          height: "100%",
          minHeight: "162px",
          width: "100%",
          border: "1px solid rgba(0, 0, 0, 0.1)",
          boxShadow: "0px 0px 10px 1px rgba(0, 0, 0, 0.1)",
          padding: "5px 20px",
        }}
      >
        <Box
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
          width={"100%"}
          flexWrap={"wrap"}
        >
          <Typography fontSize={"20px"} fontWeight={600}>
            Attendance
          </Typography>
          <Box>
            <FormControl
              sx={{
                color: "white",
                border: "none",
              }}
            >
              <Tooltip title={isSelected} placement="top">
                <Select
                  value={isSelected}
                  onChange={handleChange}
                  displayEmpty
                  sx={{
                    ...selectStyle,
                    color: "black",
                    borderRadius: "0rem",
                    padding: {
                      xs: "0rem 0.5rem", // Smaller padding on mobile
                      md: "0rem 0.125rem",
                      xl: "0rem 0.9375rem", // 15px
                    },
                    backgroundColor: "white",
                    border: "none",
                    fontSize: {
                      xs: "0.0625rem", // 1px
                      sm: "0.09375rem", // 1.5px
                      md: "0.125rem", // 2px
                    },
                    "& p": {
                      fontSize: {
                        xs: "0.875rem", // 14px on mobile
                        md: "0.9375rem", // 15px
                        lg: "1rem", // 16px
                      },
                    },
                    "& .MuiSelect-icon": {
                      color: "black",
                      marginRight: {
                        xs: "0.1875rem", // 3px
                        md: "0rem", // 4px
                        lg: "0.3125rem", // 5px
                      },
                      fontSize: {
                        xs: "1.5rem", // 24px
                        sm: "1.75rem", // 28px
                        md: "1.875rem", // 30px
                      },
                    },
                    "&:hover": {
                      backgroundColor: "white",
                    },
                  }}
                  IconComponent={KeyboardArrowDownIcon}
                  MenuProps={{
                    ...menuProps,
                    PaperProps: {
                      ...menuProps.PaperProps,
                      sx: {
                        ...menuProps.PaperProps?.sx,
                        maxHeight: {
                          xs: "12.5rem", // 200px
                          sm: "15.625rem", // 250px
                          md: "18.75rem", // 300px
                        },
                      },
                    },
                  }}
                >
                  <MenuItem
                    value="academy-climbing"
                    sx={{
                      ...menuStyle,
                      padding: {
                        xs: "0.375rem 0.5rem", // 6px 8px
                        sm: "0.5rem 0.625rem", // 8px 10px
                        md: "0.625rem 0.75rem", // 10px 12px
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        ...menuText,
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                        fontSize: {
                          xs: "0.875rem", // 14px
                          sm: "0.9375rem", // 15px
                          md: "1rem", // 16px
                        },
                      }}
                    >
                      Academy Climbing
                    </Typography>
                  </MenuItem>
                  <MenuItem
                    value="massage"
                    sx={{
                      ...menuStyle,
                      padding: {
                        xs: "0.375rem 0.5rem", // 6px 8px
                        sm: "0.5rem 0.625rem", // 8px 10px
                        md: "0.625rem 0.75rem", // 10px 12px
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        ...menuText,
                        fontSize: {
                          xs: "0.875rem", // 14px
                          sm: "0.9375rem", // 15px
                          md: "1rem", // 16px
                        },
                      }}
                    >
                      Massage
                    </Typography>
                  </MenuItem>
                  <MenuItem
                    value="physio"
                    sx={{
                      ...menuStyle,
                      padding: {
                        xs: "0.375rem 0.5rem", // 6px 8px
                        sm: "0.5rem 0.625rem", // 8px 10px
                        md: "0.625rem 0.75rem", // 10px 12px
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        ...menuText,
                        fontSize: {
                          xs: "0.875rem", // 14px
                          sm: "0.9375rem", // 15px
                          md: "1rem", // 16px
                        },
                      }}
                    >
                      Physio
                    </Typography>
                  </MenuItem>
                  <MenuItem
                    value="s-and-c"
                    sx={{
                      ...menuStyle,
                      padding: {
                        xs: "0.375rem 0.5rem", // 6px 8px
                        sm: "0.5rem 0.625rem", // 8px 10px
                        md: "0.625rem 0.75rem", // 10px 12px
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        ...menuText,
                        fontSize: {
                          xs: "0.875rem", // 14px
                          sm: "0.9375rem", // 15px
                          md: "1rem", // 16px
                        },
                      }}
                    >
                      S&C
                    </Typography>
                  </MenuItem>
                </Select>
              </Tooltip>
            </FormControl>
            <FormControl sx={{ color: "white" }}>
              <Select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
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
                {yearArr.map((item) => (
                  <MenuItem key={item} value={item} sx={menuStyle}>
                    <Typography sx={{ ...menuText, fontSize: "18px" }}>
                      {item}
                    </Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </Box>
        <Box
          position={"relative"}
          width={"100%"}
          overflow={"hidden"}
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
        >
          <Box
            display={"flex"}
            justifyContent={"flex-start"}
            alignItems={"center"}
            gap={1}
            textAlign={"center"}
            width={"100%"}
          >
            {calendarDataList
              .slice(currentIndex, currentIndex + itemsToShow)
              .map((data, index) => (
                <Box
                  key={data.month}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                    textAlign: "center",
                    backgroundColor:
                      index % 2 === 0
                        ? "rgba(255, 238, 238, 1)"
                        : "rgba(242, 228, 228, 1)",
                    flex: "0 0 auto",
                    width: "62px",
                    height: "80px",
                    padding: "10px 15px",
                    borderRadius: "10px",
                  }}
                >
                  <Typography variant="h6">{data.monthShort}</Typography>
                  <Typography variant="h6">
                    <CountUp end={data?.day} />
                  </Typography>
                </Box>
              ))}
          </Box>
          <Box
            display={"flex"}
            flexDirection={"column"}
            sx={{
              position: "absolute",
              right: 0,
              bottom: 0,
              width: "60px",
              height: "100%",
              justifyContent: "center",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Box
              component={"button"}
              onClick={handleNext}
              disabled={currentIndex + itemsToShow >= calendarDataList.length}
              sx={{
                bgcolor: "pink",
                borderRadius: "100px",
                height: "30px",
                width: "30px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: 0,
              }}
            >
              <NavigateNextIcon sx={{ fontSize: "30px" }} />
            </Box>
            <Box
              component={"button"}
              onClick={handlePrev}
              disabled={currentIndex === 0}
              sx={{
                bgcolor: "pink",
                borderRadius: "100px",
                height: "30px",
                width: "30px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: 0,
              }}
            >
              <NavigateNextIcon
                sx={{ transform: "rotate(180deg)", fontSize: "30px" }}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Attendance;
