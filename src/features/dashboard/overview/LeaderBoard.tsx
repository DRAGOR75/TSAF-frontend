/** @format */

import { Box } from "@mui/system";
import { FormControl, MenuItem, Select, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import king from "/assets/images/king.png";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
import { DashboardDetails, formatText } from "../types";
import {
  getCategoriesFilterListReq,
  getLeaderBoardReq,
  getWeekFilterReq,
} from "./services/http";
import RankingCard from "./Rankingcard";
import OpenInFullIcon from "@mui/icons-material/OpenInFull";
import { useNavigate } from "react-router-dom";
import { useMonthlyFilterContext } from "../../hooks/UseMonthlyFilter";
import { motion } from "framer-motion";

type LeaderBoardEntry = {
  profileImg: string;
  no: number;
  athleteName: string;
  sumPoint: number;
  ifsc_category?: string;
};

const LeaderBoard = ({ groupVal }: { groupVal: string }) => {
  const [competitionType, setCompetitionType] = useState("weekly");
  const [weekDate, setWeekDate] = useState("");
  const [selectCategory, setSelectCategory] = useState("");
  const [selectGroup, setSelectGroup] = useState<string>("focus-group");
  const [isSelectedMonth, setIsSelectedMonth] = useState(4);
  const [isSelectedYear, setIsSelectedYear] = useState(
    new Date().getFullYear()
  );
  const { monthlyFilterData } = useMonthlyFilterContext();
  const [leaderData, setLeaderData] = useState<LeaderBoardEntry[]>([]);
  const [weekFilterData, setWeekFilterData] = useState<LeaderBoardEntry[]>([]);
  const [currentActivity, setCurrentActivity] = useState("bouldering");
  const activityArr = ["bouldering", "leadHold"];
  const [animateScale, setAnimateScale] = useState(false);
  const [categoryFilterData, setCategoryFilterData] = useState<
    LeaderBoardEntry[]
  >([]);
  useEffect(() => {
    if (groupVal) {
      setSelectGroup(groupVal);
    }
  }, [groupVal]);
  const handleAnimationComplete = () => {
    setAnimateScale(true);
  };
  const handleChange = (event: any) => {
    setCompetitionType(event.target.value);
  };
  const handleCategoryChange = (event: any) => {
    setSelectCategory(event.target.value);
  };
  const handleGroupChange = (event: any) => {
    setSelectGroup(event.target.value);
  };
  const handleMonthChange = (event: any) =>
    setIsSelectedMonth(event.target.value);
  const handleWeekFilterChange = (event: any) => {
    setWeekDate(event.target.value);
  };
  const navigate = useNavigate();
  const handleNavigate = () => {
    return navigate("/leaderboard");
  };
  const fetchWeekFilterList = async () => {
    try {
      const weeklyList: any = await getWeekFilterReq();
      setWeekFilterData(weeklyList);
      if (weeklyList.length > 0) {
        setWeekDate(weeklyList[0]);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchWeekFilterList();
  }, []);
  const fetchCategoryFilterList = async () => {
    try {
      const categoryList: any = await getCategoriesFilterListReq({
        group: "academy",
        categoryType: "ifsc",
      });
      setSelectCategory(categoryList[0]);
      setCategoryFilterData(categoryList);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCategoryFilterList();
  }, []);
  const fetchLeaderBoardList = async () => {
    try {
      const grassRootList: any = await getLeaderBoardReq({
        competitionType: competitionType,
        group: selectGroup,
        ifsc: selectCategory,
        ...(competitionType === "monthly" && { month: isSelectedMonth }),
        ...(competitionType === "monthly" && {
          year: isSelectedYear,
        }),
        ...(competitionType === "weekly" && { week: weekDate }),
      });

      if (competitionType === "weekly") {
        const leaderBoardList = await grassRootList?.map(
          (val: DashboardDetails, index: number) => ({
            no: index + 1,
            athleteName: formatText(`${val?.athleteName}`),
            sumPoint: val?.sumPoints,
            ifsc_category: val?.ifscCategory,
            profileImg: val?.profileImg,
          })
        );

        setLeaderData(leaderBoardList);
      } else {
        setLeaderData([
          ...grassRootList.map((val: any) => ({
            ...val,
            profileImg: val?.profileImg,
            ifsc_category: val?.ifscCategory,
          })),
        ]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (selectCategory) {
      fetchLeaderBoardList();
    }
  }, [
    competitionType,
    isSelectedMonth,
    selectCategory,
    selectGroup,
    weekDate,
    isSelectedYear,
  ]);

  useEffect(() => {
    setCurrentActivity(activityArr[0]);
  }, [competitionType]);

  function getAngleFromPoint(val: any) {
    if (currentActivity === "bouldering") {
      return val?.bouldering;
    } else if (currentActivity === "leadHold") {
      return val?.leadHold;
    }
  }
  const leaderboardBoxColor = [
    "rgba(37, 42, 64, 1)",
    "rgba(19, 75, 132, 1)",
    "rgba(31 ,117, 205,1)",
  ];
  // const desiredOrder = [2, 1, 3];

  // const orderedLeaderData = desiredOrder
  //   .map((rank) => leaderData.find((val) => val.no === rank))
  //   .filter(Boolean);

  return (
    <>
      <Box
        display={"flex"}
        position={"relative"}
        flexDirection={"column"}
        alignItems={"center"}
        justifyContent={"center"}
        height={"544px"}
        padding={2}
        bgcolor={"white"}
        overflow={"hidden"}
        borderRadius={5}
        border={"1px solid rgb(0,0,0,0.1)"}
        boxShadow={"0px 0px 10px 1px rgb(0,0,0,0.1)"}
      >
        <Typography fontSize={"22px"} sx={{ marginBottom: "2px" }}>
          Leaderboard
        </Typography>
        <FormControl
          sx={{
            mt: 0.8,
            minWidth: 250,
            color: "white",
            border: "none",
          }}
        >
          <Select
            value={competitionType}
            onChange={handleChange}
            displayEmpty
            sx={{
              ...selectStyle,
              color: "rgb(0,0,0,0.6)",
              backgroundColor: "white",
              border: "1px solid rgb(0,0,0,0.5)",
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
            MenuProps={menuProps}
          >
            <MenuItem value="weekly" sx={menuStyle}>
              <Typography sx={menuText}>Weekly Competition</Typography>
            </MenuItem>
            <MenuItem value="monthly" sx={menuStyle}>
              <Typography sx={menuText}>Monthly Competition</Typography>
            </MenuItem>
          </Select>
        </FormControl>
        <Box
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          width={"100%"}
        >
          <FormControl
            sx={{
              minWidth: 130,
              color: "white",
              border: "none",
            }}
          >
            <Select
              value={selectGroup}
              onChange={handleGroupChange}
              displayEmpty
              sx={{
                ...selectStyle,
                m: 0,
                padding: 0,
                minWidth: 150,
                color: "rgb(0,0,0,0.6)",
                backgroundColor: "white",
                border: "none",
                "& .MuiSelect-icon": {
                  color: "black",
                  marginRight: "0px",
                  fontSize: "30px",
                },
                "&:hover": {
                  backgroundColor: "white",
                },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={menuProps}
            >
              <MenuItem value={"focus-group"} sx={menuStyle}>
                <Typography sx={menuText}>{"Focus-group"}</Typography>
              </MenuItem>
              <MenuItem value={"grassroot"} sx={menuStyle}>
                <Typography sx={menuText}>{"Grassroot"}</Typography>
              </MenuItem>
            </Select>
          </FormControl>
          {competitionType === "weekly" ? (
            <>
              <FormControl
                sx={{
                  minWidth: 130,
                  color: "white",
                  border: "none",
                }}
              >
                <Select
                  value={weekDate}
                  onChange={handleWeekFilterChange}
                  displayEmpty
                  sx={{
                    ...selectStyle,
                    m: 0,
                    padding: 0,
                    minWidth: 150,
                    color: "rgb(0,0,0,0.6)",
                    backgroundColor: "white",
                    border: "none",
                    "& .MuiSelect-icon": {
                      color: "black",
                      marginRight: "0px",
                      fontSize: "30px",
                    },
                    "&:hover": {
                      backgroundColor: "white",
                    },
                  }}
                  IconComponent={KeyboardArrowDownIcon}
                  MenuProps={menuProps}
                >
                  {weekFilterData?.map((item: any) => (
                    <MenuItem key={item} value={item} sx={menuStyle}>
                      <Typography sx={menuText}>{item}</Typography>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </>
          ) : (
            <>
              <FormControl
                sx={{
                  minWidth: 130,
                  color: "white",
                  border: "none",
                }}
              >
                <Select
                  value={isSelectedMonth}
                  onChange={handleMonthChange}
                  displayEmpty
                  sx={{
                    ...selectStyle,
                    m: 0,
                    padding: 0,
                    color: "rgb(0,0,0,0.6)",
                    backgroundColor: "white",
                    minWidth: 40,
                    "& .MuiSelect-icon": {
                      color: "black",
                      fontSize: "30px",
                      marginRight: "10px",
                    },
                    "&:hover": { backgroundColor: "white" },
                  }}
                  IconComponent={KeyboardArrowDownIcon}
                  MenuProps={menuProps}
                >
                  {monthlyFilterData?.map((item: any) => (
                    <MenuItem
                      key={item.month}
                      value={item.monthNumber}
                      sx={menuStyle}
                    >
                      <Typography sx={{ ...menuText }}>{item.month}</Typography>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl
                sx={{
                  minWidth: 130,
                  color: "white",
                  border: "none",
                }}
              >
                <Select
                  value={isSelectedYear}
                  onChange={(e) => setIsSelectedYear(e.target.value as number)}
                  displayEmpty
                  sx={{
                    ...selectStyle,
                    m: 0,
                    padding: 0,
                    color: "rgb(0,0,0,0.6)",
                    backgroundColor: "white",
                    minWidth: 40,
                    "& .MuiSelect-icon": {
                      color: "black",
                      fontSize: "30px",
                      marginRight: "10px",
                    },
                    "&:hover": { backgroundColor: "white" },
                  }}
                  IconComponent={KeyboardArrowDownIcon}
                  MenuProps={menuProps}
                >
                  {[
                    ...new Set(
                      monthlyFilterData.flatMap((item: any) => item.year)
                    ),
                  ]?.map((item: any) => (
                    <MenuItem key={item} value={item} sx={menuStyle}>
                      <Typography sx={{ ...menuText }}>{item}</Typography>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl
                sx={{
                  minWidth: 80,
                  color: "white",
                  border: "none",
                }}
              >
                <Select
                  value={currentActivity}
                  onChange={(e) => {
                    setCurrentActivity(e.target.value);
                  }}
                  displayEmpty
                  sx={{
                    ...selectStyle,
                    m: 0,
                    padding: 0,
                    color: "rgb(0,0,0,0.6)",
                    backgroundColor: "white",
                    minWidth: 150,
                    "& .MuiSelect-icon": {
                      color: "black",
                      fontSize: "30px",
                      marginRight: "10px",
                    },
                    "&:hover": { backgroundColor: "white" },
                  }}
                  IconComponent={KeyboardArrowDownIcon}
                  MenuProps={menuProps}
                >
                  {activityArr?.map((item: any) => (
                    <MenuItem key={item} value={item} sx={menuStyle}>
                      <Typography sx={{ ...menuText }}>
                        {formatText(item)}
                      </Typography>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </>
          )}
          <FormControl
            sx={{
              minWidth: 130,
              color: "white",
              border: "none",
            }}
          >
            <Select
              value={selectCategory}
              onChange={handleCategoryChange}
              displayEmpty
              sx={{
                ...selectStyle,
                m: 0,
                padding: 0,
                minWidth: 80,
                color: "rgb(0,0,0,0.6)",
                backgroundColor: "white",
                border: "none",
                "& .MuiSelect-icon": {
                  color: "black",
                  marginRight: "10px",
                  fontSize: "30px",
                },
                "&:hover": {
                  backgroundColor: "white",
                },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={menuProps}
            >
              {categoryFilterData?.map((item: any) => (
                <MenuItem key={item} value={item} sx={menuStyle}>
                  <Typography sx={menuText}>{formatText(item)}</Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

    
        <Box
          display="flex"
          justifyContent="center"
          alignItems="flex-end"
          width="100%"
          maxWidth="600px"
          overflow="hidden"
          position={"relative"}
          sx={{ minHeight: "370px", height: "auto" }}
        >
          <>
            {[1, 0, 2]?.map((index) => {
              const cardHeight =
                index === 0 ? 255 : index === 1 ? 190 : index === 2 ? 160 : 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, height: "0px" }}
                  animate={{ opacity: 1, height: cardHeight }}
                  transition={{
                    duration: cardHeight / 230,
                    delay: 0,
                    ease: "linear",
                    type: "spring",
                  }}
                  style={{
                    display: "inline-block",
                    width: "100%",
                  }}
                  onAnimationComplete={handleAnimationComplete}
                >
                  <RankingCard
                    rank={index + 1}
                    animateScale={animateScale}
                    user={leaderData[index]?.profileImg || "-"}
                    name={leaderData[index]?.athleteName || "-"}
                    score={
                      competitionType === "weekly"
                        ? leaderData[index]?.sumPoint || 0
                        : getAngleFromPoint(leaderData[index] || 0)
                    }
                    category={leaderData[index]?.ifsc_category || "-"}
                    rankColor={leaderboardBoxColor[index]}
                    borderColor={
                      index === 0
                        ? "rgba(255, 170, 0, 1)"
                        : index === 1
                        ? "rgba(0, 155, 214, 1)"
                        : "rgba(0, 217, 95, 1)"
                    }
                    height={cardHeight}
                  />
                </motion.div>
              );
            })}
            <Box
              width={"100%"}
              height={"50px"}
              display="flex"
              justifyContent="center"
              alignItems="center"
              position={"absolute"}
              top={12}
            >
              <motion.img
                src={king}
                alt="kingimage"
                style={{
                  height: "100%",
                  maxWidth: "40%",
                  objectFit: "contain",
                }}
                initial={{ scale: 0 }}
                animate={{
                  scale: animateScale ? 1 : 0,
                }}
                transition={{
                  duration: 1,
                  delay: 0.6,
                  type: "spring",
                  stiffness: 80,
                }}
              />
            </Box>
          </>
        </Box>

        <Box
          onClick={handleNavigate}
          sx={{
            container: "",
            position: "absolute",
            top: 10,
            right: 10,
            bgcolor: "rgba(19, 75, 132, 1)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "33px",
            width: "33px",
            color: "white",
            borderRadius: "50px",
            cursor: "pointer",
          }}
        >
          <OpenInFullIcon sx={{ fontSize: "18px" }} />
        </Box>
      </Box>
    </>
  );
};

export default LeaderBoard;
