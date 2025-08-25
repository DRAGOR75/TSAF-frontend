/** @format */

import {
  Box,
  Divider,
  MenuItem,
  Popover,
  Select,
  Typography,
} from "@mui/material";
import bronze from "/assets/images/bronze.png";
import silver from "/assets/images/silver.png";
import gold from "/assets/images/gold.png";
import awards from "/assets/images/awards.png";
import { useEffect, useState } from "react";
import { getAthleteRankReq, getTotalMedalReq } from "../services/https";
import { formatText } from "../../dashboard/types";
import { useParams } from "react-router-dom";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CountUp from "react-countup";
interface Props {
  currentYear: string;
  onchangeYear: (event: Event) => void;
  years: any[];
}
const AwardsAchievement = ({ currentYear, onchangeYear, years }: Props) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [totalMedals, setTotalMedals] = useState<any[]>([]);
  const { id } = useParams();
  const [totalMedalsDetails, setTotalMedalsDetails] = useState<any>({});
  const [rankDataList, setRankDataList] = useState<any>({});
  const [currentMedal, setCurrentMedal] = useState<string | null>(null);
  const handlePopoverOpen = (
    event: React.MouseEvent<HTMLElement>,
    medalType: string
  ) => {
    setAnchorEl(event.currentTarget);
    setCurrentMedal(medalType);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
    setCurrentMedal(null);
  };

  const open = Boolean(anchorEl);

  const fetchTotalMedals = async () => {
    try {
      if (id && currentYear) {
        const totalMedalDataList = await getTotalMedalReq(id, {
          year: currentYear,
        });

        const totalMedalsList = totalMedalDataList?.totalMedals.map(
          (val: any) => ({
            bronze: val?.bronze,
            gold: val?.gold,
            silver: val?.silver,
          })
        );

        setTotalMedals(totalMedalsList);
        const totalMedalsDetails = {
          gold: totalMedalDataList?.gold,
          silver: totalMedalDataList?.silver,
          bronze: totalMedalDataList?.bronze,
        };

        setTotalMedalsDetails(totalMedalsDetails);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const fetchAthleteRank = async () => {
    try {
      const athleteRankList = await getAthleteRankReq(id);
      const setRankData = {
        centre: athleteRankList?.centre[0],
        weekly: athleteRankList?.weekly[0],
        category: athleteRankList?.category[0],
      };

      setRankDataList(setRankData);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (id) {
      fetchAthleteRank();
      fetchTotalMedals();
    }
  }, [id, currentYear]);

  const infoData: any[] = [
    {
      imgSrc: gold,
      label: "Gold",
      value: <CountUp end={totalMedals[0]?.gold || 0} />,
      bg: "rgba(255, 201, 42, 1)",
      color: "#FFB302",
      details: totalMedalsDetails?.gold || [],
    },

    {
      imgSrc: silver,
      label: "Silver",
      value: <CountUp end={totalMedals[0]?.silver || 0} />,
      bg: "rgba(229, 229, 229, 1)",
      color: "#6c7a86",
      details: totalMedalsDetails?.silver || [],
    },
    {
      imgSrc: bronze,
      label: "Bronze",
      value: <CountUp end={totalMedals[0]?.bronze || 0} />,
      bg: "rgba(235, 193, 125, 1)",
      color: "#CD7F32",
      details: totalMedalsDetails?.bronze || [],
    },
  ];
  const rankData = [
    {
      label: "Category Rank",
      value: <CountUp end={rankDataList?.category?.rank || 0} />,
      bg: "rgba(235, 193, 125, 1)",
      color1: "rgba(255, 235, 235, 1)",
      color2: "rgba(255, 125, 168, 1)",
    },
    {
      label: "Center Rank",
      value: <CountUp end={rankDataList?.centre?.rank || 0} />,
      color1: "rgba(248, 235, 255, 1)",
      color2: "rgba(208, 185, 255, 1)",
    },
    {
      label: "Monthly Rank",
      value: <CountUp end={0} />,
      color1: "rgba(235, 242, 255, 1)",
      color2: "rgba(187, 210, 255, 1)",
    },
    {
      label: "Weekly Rank",
      value: <CountUp end={rankDataList?.weekly?.rank || 0} />,
      color1: "rgba(232, 255, 221, 1)",
      color2: "rgba(100, 203, 100, 1)",
    },
  ];
  return (
    <>
      <Box
        display={"flex"}
        sx={{
          bgcolor: "white",
          borderRadius: "30px",
          height: "auto",
          minHeight: "150px",
          width: "100%",
          border: "1px solid rgba(0, 0, 0, 0.1)",
          overflow: "hidden",
          boxShadow: "0px 0px 10px 1px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Box
          height={"184px"}
          width={"200px"}
          borderRadius={"30px"}
          bgcolor={"rgba(249, 255, 209, 1)"}
        >
          <img src={awards} alt="awards" height={"100%"} width={"100%"} />
        </Box>
        <Box
          display="flex"
          width="50%"
          flexWrap="wrap"
          justifyContent={"flex-start"}
          alignItems={"center"}
        >
          <Box
            display={"flex"}
            justifyContent={"space-between"}
            alignItems={"center"}
            width={"100%"}
          >
            <Typography variant="h5" ml={2}>
              Awards & Achievement
            </Typography>
            <Select
              value={currentYear}
              onChange={(e) => {
                onchangeYear(e as any);
              }}
              displayEmpty
              sx={{
                ...selectStyle,
                m: 0,
                color: "black",
                backgroundColor: "white",
                border: "none",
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
            >
              {years?.map((item) => (
                <MenuItem key={item} value={item} sx={menuStyle}>
                  <Typography
                    sx={{
                      ...menuText,
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item}
                  </Typography>
                </MenuItem>
              ))}
            </Select>
          </Box>
          <Box
            ml={1}
            display="flex"
            justifyContent="space-around"
            alignItems="center"
            width="100%"
            flexWrap="wrap"
          >
            {infoData?.map((item, index) => (
              <Box
                key={index}
                display="flex"
                justifyContent="flex-start"
                alignItems="flex-start"
                flexWrap={"wrap"}
                width={"30%"}
                mb={2}
                padding={1}
                bgcolor={item.bg}
                borderRadius={"10px"}
              >
                <Box
                  component="img"
                  src={item.imgSrc}
                  alt={item.label}
                  height="60px"
                  width="60px"
                  mr={1.5}
                  sx={{ cursor: "pointer" }}
                  onClick={(event) => handlePopoverOpen(event, item.label)}
                />
                <Box textAlign="left">
                  <Typography variant="h6" style={{ cursor: "pointer" }}>
                    {item.value}
                  </Typography>
                  <Typography variant="body1">{item.label}</Typography>
                </Box>

                {currentMedal &&
                  totalMedalsDetails[currentMedal.toLowerCase()] &&
                  totalMedalsDetails[currentMedal.toLowerCase()].length > 0 && (
                    <Popover
                      open={open}
                      anchorEl={anchorEl}
                      onClose={handlePopoverClose}
                      anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "left",
                      }}
                      transformOrigin={{
                        vertical: "top",
                        horizontal: "left",
                      }}
                    >
                      <Box
                        sx={{
                          bgcolor: "white",
                          border: "1px solid rgba(0,0,0,0.1)",
                          boxShadow: "1px 1px 10px 1px rgba(0,0,0,0.1)",
                          width: "100%",
                          p: "5px 20px",
                        }}
                      >
                        <Typography
                          variant="h6"
                          sx={{
                            color: infoData.find(
                              (item) => item.label === currentMedal
                            )?.color,
                            fontWeight: "800",
                            mt: 1,
                          }}
                        >
                          {currentMedal}
                        </Typography>
                        <Divider
                          sx={{
                            mb: 1,
                            width: "90px",
                            fontSize: "20px",
                            borderColor: "rgba(0, 0, 0, 0.1)",
                            borderWidth: "1px",
                            textAlign: "center",
                          }}
                        />
                        <Box sx={{ p: 2 }}>
                          {currentMedal &&
                            totalMedalsDetails[currentMedal.toLowerCase()]?.map(
                              (detail: any, idx: number) => (
                                <>
                                  <Typography key={idx} mb={1.3}>
                                    {formatText(detail.league)}
                                    <strong> ({detail.leagueYear})</strong>
                                  </Typography>
                                </>
                              )
                            )}
                        </Box>
                      </Box>
                    </Popover>
                  )}
              </Box>
            ))}
          </Box>
        </Box>
        <Divider
          orientation="vertical"
          variant="middle"
          flexItem
          sx={{
            width: "2px",
            borderColor: "rgba(0, 0, 0, 0.5)",
            borderStyle: "dotted",
            mx: "30px",
            mb: "30px",
            mt: "30px",
          }}
        />
        {/* //Ranked data */}
        <Box
          maxWidth={"600px"}
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          flexDirection={"column"}
          gap={2}
        >
          <Box display={"flex"} gap={2}>
            {rankData?.slice(0, 2).map((rank, index) => (
              <Box
                key={index}
                bgcolor={rank.color1}
                width={"40%"}
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
                padding={"10px"}
                borderRadius={"15px"}
              >
                <Typography
                  variant="body1"
                  lineHeight={1.1}
                  letterSpacing={0.5}
                >
                  {rank.label}
                </Typography>
                <Box
                  height={"40px"}
                  width={"50px"}
                  borderRadius={"10px"}
                  bgcolor={rank.color2}
                  color={"white"}
                  display={"flex"}
                  justifyContent={"center"}
                  alignItems={"center"}
                  ml={2}
                  p={1}
                >
                  <Typography variant="h6" fontWeight={700}>
                    {rank.value}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
          <Box display={"flex"} gap={2} justifyContent={"center"} ml={1}>
            {rankData.slice(2, 4).map((rank, index) => (
              <Box
                key={index}
                bgcolor={rank.color1}
                width={"40%"}
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
                padding={"10px"}
                borderRadius={"15px"}
              >
                <Typography
                  variant="body1"
                  lineHeight={1.1}
                  letterSpacing={0.5}
                >
                  {rank.label}
                </Typography>
                <Box
                  height={"40px"}
                  width={"50px"}
                  borderRadius={"10px"}
                  bgcolor={rank.color2}
                  color={"white"}
                  display={"flex"}
                  justifyContent={"center"}
                  alignItems={"center"}
                  ml={2}
                  p={1}
                >
                  <Typography variant="h6" fontWeight={700}>
                    {rank.value}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default AwardsAchievement;
