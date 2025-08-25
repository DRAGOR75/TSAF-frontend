/** @format */

import { useEffect, useState } from "react";
import {
  Box,
  FormControl,
  Select,
  MenuItem,
  Typography,
  Divider,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
import tread from "/assets/images/tread.svg";
import { AthleteDetails } from "../../dashboard/types";
import { getAthleteMonthlyTrendsReq } from "../services/https";
import { useParams } from "react-router-dom";
import { useMonthlyFilterContext } from "../../hooks/UseMonthlyFilter";
import { motion } from "framer-motion";
import TimeCount from "../../../common/TimeCount";
import { getyearAndMonthFilterFromMonthlyComp } from "../../dashboard/centreOverview/service/https";

const MonthTreadCoach = () => {
  const [isSelectedMonth, setIsSelectedMonth] = useState(0);
  const [isSelectedYear, setIsSelectedYear] = useState<any>(
    new Date().getFullYear()
  );
  const [yearArr, setYearArr] = useState<any[]>([]);
  const [monthTrendsData, setMonthTrendsData] = useState<any[]>([]);
  const { id } = useParams();
  const handleChange = (event: any) => setIsSelectedMonth(event.target.value);
  const textcolor = "rgb(0,0,0,0.5)";
  const { monthlyFilterData } = useMonthlyFilterContext();
  const fetchMonthlyYears = async () => {
    try {
      const res = await getyearAndMonthFilterFromMonthlyComp();
      setYearArr(res?.years.sort((a: any, b: any) => b - a));
    } catch (error) {
      console.log(error);
    }
  };

  const fetchMonthlyTrends = async () => {
    try {
      if (id) {
        const personalDataList: AthleteDetails[] =
          await getAthleteMonthlyTrendsReq(
            { month: isSelectedMonth, year: isSelectedYear },
            id
          );

        const monthlyTrendsDataList = personalDataList?.map(
          (val: AthleteDetails) => ({
            bouldering: val?.bouldering || "-",
            leadTime: val?.leadTime || "-",
            leadHold: val?.leadHold || "-",
            speedTime: val?.speedTime || "-",
          })
        );

        setMonthTrendsData(monthlyTrendsDataList);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchMonthlyTrends();
  }, [isSelectedMonth, id, isSelectedYear]);
  useEffect(() => {
    if (monthlyFilterData.length > 0) {
      const currentMonth = new Date().getMonth() + 1;
      const availableMonths = monthlyFilterData.map(month => month.monthNumber);

      if (availableMonths.includes(currentMonth)) {
        setIsSelectedMonth(currentMonth);
      } else {
        const latestMonth = Math.max(...availableMonths);
        setIsSelectedMonth(latestMonth);
      }
    }
  }, [monthlyFilterData]);
  useEffect(() => {
    fetchMonthlyYears();
  }, []);
  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      sx={{
        bgcolor: "white",
        borderRadius: 5,
        height: "232px",
        width: "100%",
        border: "1px solid rgba(0, 0, 0, 0.1)",
        boxShadow: "0px 0px 10px 1px rgba(0, 0, 0, 0.1)",
        padding: "0px 1.3rem",
      }}
    >
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        width="100%"
        sx={{
          maxHeight: "54px",
        }}
      >
        <Typography fontSize="20px" fontWeight={600}>
          Monthly Performance
        </Typography>
        <Box>
          <FormControl sx={{ color: "white" }}>
            <Select
              value={isSelectedMonth}
              onChange={handleChange}
              displayEmpty
              sx={{
                ...selectStyle,
                color: "black",
                backgroundColor: "white",
                "& .MuiSelect-icon": { color: "black", fontSize: "30px" },
                "&:hover": { backgroundColor: "white" },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={menuProps}
            >
              {monthlyFilterData?.map(item => (
                <MenuItem
                  key={item.month}
                  value={item.monthNumber}
                  sx={menuStyle}
                >
                  <Typography sx={{ ...menuText, fontSize: "20px" }}>
                    {item.month}
                  </Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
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
      </Box>
      <Box
        display="flex"
        justifyContent="space-evenly"
        alignItems="center"
        width={"100%"}
        gap={4}
        px={4}
        overflow="hidden"
        paddingInline={"1rem"}
      >
        <Box height="178px" width={"100%"}>
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            width="100%"
            height="50%"
          >
            <Box
              width="60%"
              display="flex"
              flexDirection="column"
              alignItems="flex-end"
            >
              <Typography variant="h6" fontWeight="bold" mb={0.5}>
                <TimeCount end={monthTrendsData[0]?.bouldering || "-"} />
              </Typography>
              <Typography variant="body1" color={textcolor} fontSize={"1rem"}>
                Bouldering
              </Typography>
            </Box>
            <Divider
              orientation="vertical"
              sx={{
                width: "1px",
                height: "100%",
                borderColor: "rgba(0, 0, 0, 0.5)",
                borderStyle: "dotted",
                mx: "20px",
              }}
            />
            <Box width="60%">
              <Typography variant="h6" fontWeight="bold" mb={0.5}>
                <TimeCount end={monthTrendsData[0]?.speedTime || "-"} />
              </Typography>
              <Typography variant="body1" color={textcolor} fontSize={"1rem"}>
                Speed - time
              </Typography>
            </Box>
          </Box>
          <Divider
            orientation="horizontal"
            sx={{
              height: "1px",
              borderColor: "rgba(0, 0, 0, 0.5)",
              borderStyle: "dotted",
            }}
          />
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            width="100%"
            height="50%"
          >
            <Box
              width="60%"
              display="flex"
              flexDirection="column"
              alignItems="flex-end"
            >
              <Typography
                variant="body1"
                mb={0.5}
                color={textcolor}
                fontSize={"1rem"}
              >
                Lead Hold
              </Typography>
              <Typography variant="h6" fontWeight="bold">
                <TimeCount end={monthTrendsData[0]?.leadHold || "-"} />
              </Typography>
            </Box>
            <Divider
              orientation="vertical"
              sx={{
                width: "1px",
                height: "99%",
                borderColor: "rgba(0, 0, 0, 0.5)",
                borderStyle: "dotted",
                mx: "20px",
              }}
            />
            <Box width="60%">
              <Typography
                variant="body1"
                mb={0.5}
                color={textcolor}
                fontSize={"1rem"}
              >
                Lead - time
              </Typography>
              <Typography variant="h6" fontWeight="bold">
                <TimeCount end={monthTrendsData[0]?.leadTime || "-"} />
              </Typography>
            </Box>
          </Box>
        </Box>

        <motion.div
          initial={{ y: "10vh", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.5,
            delay: 0.1,
            type: "spring",
            stiffness: 20,
          }}
          style={{ display: "inline-block", width: "100%" }}
        >
          <Box height="180px" width="100%">
            <img src={tread} alt="tread svg" height="100%" width="100%" />
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
};

export default MonthTreadCoach;
