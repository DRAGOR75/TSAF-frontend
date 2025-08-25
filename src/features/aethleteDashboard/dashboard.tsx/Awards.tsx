import { useEffect, useRef, useState } from "react";
import {
  Divider,
  FormControl,
  MenuItem,
  Select,
  styled,
  Tooltip,
  tooltipClasses,
  TooltipProps,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";

import { getAwardsDataReq, getAwardsYearsReq } from "../services/http";
import { formatText } from "../../dashboard/types";
import { useParams } from "react-router-dom";
import bronze from "/assets/images/bronze.png";
import silver from "/assets/images/silver.png";
import gold from "/assets/images/gold.png";
import CountUp from "react-countup";

const HtmlTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: "#f5f5f9",
    color: "rgba(0, 0, 0, 0.87)",
    maxWidth: theme.breakpoints.values.sm,
    fontSize: theme.typography.pxToRem(12),
    border: "1px solid #dadde9",
  },
}));

interface AwardData {
  imgSrc: string;
  label: string;
  value: any;
  bg: string;
  valuename?: string;
  popOver?: any;
  score?: number;
}

const Awards = () => {
  const { id } = useParams();
  const [currentYear, setCurrentYear] = useState<any>(new Date().getFullYear());
  const [leagueYears, setLeagueYears] = useState([]);
  const [currentToolTipIndex, setToolTipIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [awardsData, setAwardsData] = useState<AwardData[]>([]);
  const [athleteAwardsList, setAthleteAwardsList] = useState<any[]>([]);

  const fetchAwardsYear = async () => {
    try {
      const awardsFilterYears: any = await getAwardsYearsReq({ athleteId: id });
      if (awardsFilterYears.length > 0) {
        setLeagueYears(awardsFilterYears);
        setCurrentYear(awardsFilterYears.sort().reverse()[0]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchCenterAwardsList = async () => {
    try {
      const getAllCenterList = await getAwardsDataReq({
        athleteId: id,
        year: currentYear,
      });
      setAthleteAwardsList([
        {
          totalGold: {
            gold: getAllCenterList?.totalMedals?.totalGold,
            leagues: getAllCenterList?.goldWinLeagues,
          },
          totalSilver: {
            silver: getAllCenterList?.totalMedals?.totalSilver,
            leagues: getAllCenterList?.silverWinLeagues,
          },
          totalBronze: {
            bronze: getAllCenterList?.totalMedals?.totalBronze,
            leagues: getAllCenterList?.bronzeWinLeagues,
          },
        },
      ]);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    setCurrentYear(0);
    fetchAwardsYear();
  }, [id]);

  useEffect(() => {
    if (currentYear) {
      fetchCenterAwardsList();
    }
  }, [currentYear, id]);

  useEffect(() => {
    if (!athleteAwardsList || athleteAwardsList.length === 0) {
      setAwardsData([]); // Ensure awardsData is reset when no data is available
      return;
    }

    const updatedAwardsData: AwardData[] = [
      {
        imgSrc: gold,
        label: "Gold",
        score: athleteAwardsList[0]?.totalGold?.gold || 0,
        value: <CountUp end={athleteAwardsList[0]?.totalGold?.gold || 0} />,
        bg: "rgba(255, 201, 42, 1)",
        popOver:
          (athleteAwardsList[0]?.totalGold?.gold || 0) > 0 ? (
            <div style={{ overflowX: "auto" }}>
              <Box
                sx={{
                  bgcolor: "white",
                  width: "100%",
                  p: "0.3125rem 1.25rem",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    color: "rgba(255, 201, 42, 1)",
                    fontWeight: "800",
                    mt: 1,
                  }}
                >
                  Gold
                </Typography>
                <Divider
                  sx={{
                    mb: 1,
                    width: "5.625rem",
                    fontSize: "1.25rem",
                    borderColor: "rgba(0, 0, 0, 0.1)",
                    borderWidth: "1px",
                    textAlign: "center",
                  }}
                />
                <Box sx={{ p: 2 }}>
                  {athleteAwardsList[0]?.totalGold?.leagues?.length > 0
                    ? athleteAwardsList[0]?.totalGold?.leagues.map(
                        (val: any, idx: number) => (
                          <Typography key={idx} mb={1.3}>
                            {formatText(val)}
                            <strong> ({currentYear})</strong>
                          </Typography>
                        )
                      )
                    : "No leagues available"}
                </Box>
              </Box>
            </div>
          ) : null,
      },
      {
        imgSrc: silver,
        label: "Silver",
        score: Number(athleteAwardsList[0]?.totalSilver?.silver) || 0,
        value: (
          <CountUp
            end={Number(athleteAwardsList[0]?.totalSilver?.silver) || 0}
          />
        ),
        bg: "rgba(229, 229, 229, 1)",
        popOver:
          (Number(athleteAwardsList[0]?.totalSilver?.silver) || 0) > 0 ? (
            <div style={{ overflowX: "auto" }}>
              <Box
                sx={{ bgcolor: "white", width: "100%", p: "0.3125rem 1.25rem" }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    color: "rgba(229, 229, 229, 1)",
                    fontWeight: "800",
                    mt: 1,
                  }}
                >
                  Silver
                </Typography>
                <Divider
                  sx={{
                    mb: 1,
                    width: "5.625rem",
                    fontSize: "1.25rem",
                    borderColor: "rgba(0, 0, 0, 0.1)",
                    borderWidth: "1px",
                    textAlign: "center",
                  }}
                />
                <Box sx={{ p: 2 }}>
                  {athleteAwardsList[0]?.totalSilver?.leagues?.length > 0
                    ? athleteAwardsList[0]?.totalSilver?.leagues.map(
                        (val: any, idx: number) => (
                          <Typography key={idx} mb={1.3}>
                            {formatText(val)}
                            <strong> ({currentYear})</strong>
                          </Typography>
                        )
                      )
                    : "No leagues available"}
                </Box>
              </Box>
            </div>
          ) : null,
      },
      {
        imgSrc: bronze,
        label: "Bronze",
        score: Number(athleteAwardsList[0]?.totalBronze?.bronze) || 0,
        value: (
          <CountUp
            end={Number(athleteAwardsList[0]?.totalBronze?.bronze) || 0}
          />
        ),
        bg: "rgba(235, 193, 125, 1)",
        popOver:
          (Number(athleteAwardsList[0]?.totalBronze?.bronze) || 0) > 0 ? (
            <div style={{ overflowX: "auto", width: "100%" }}>
              <Box
                sx={{ bgcolor: "white", width: "100%", p: "0.3125rem 1.25rem" }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    color: "rgba(235, 193, 125, 1)",
                    fontWeight: "800",
                    mt: 1,
                  }}
                >
                  Bronze
                </Typography>
                <Divider
                  sx={{
                    mb: 1,
                    width: "5.625rem",
                    fontSize: "1.25rem",
                    borderColor: "rgba(0, 0, 0, 0.1)",
                    borderWidth: "1px",
                    textAlign: "center",
                  }}
                />
                <Box sx={{ p: 2 }}>
                  {athleteAwardsList[0]?.totalBronze?.leagues?.length > 0
                    ? athleteAwardsList[0]?.totalBronze?.leagues.map(
                        (val: any, idx: number) => (
                          <Typography key={idx} mb={1.3}>
                            {formatText(val)}
                            <strong> ({currentYear})</strong>
                          </Typography>
                        )
                      )
                    : "No leagues available"}
                </Box>
              </Box>
            </div>
          ) : null,
      },
    ];

    setAwardsData(updatedAwardsData);
  }, [athleteAwardsList]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setToolTipIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      sx={{
        bgcolor: "white",
        borderRadius: "1.25rem",
        height: "auto",
        width: "100%",
        border: "1px solid rgba(0, 0, 0, 0.1)",
        boxShadow: "0px 0px 0.625rem 0.0625rem rgba(0, 0, 0, 0.1)",
        padding: {
          xs: "0.5rem 1rem",
          sm: "0.5625rem 1.25rem",
        },
        // marginTop: "2.1875rem",
      }}
    >
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        width="100%"
        flexWrap="wrap"
      >
        <Typography
          sx={{
            fontSize: {
              xs: "1rem",
              sm: "1.125rem",
              md: "1.25rem",
            },
            fontWeight: 600,
          }}
        >
          Awards
        </Typography>
        <Box display="flex" justifyContent="right" alignItems="center">
          <FormControl
            sx={{
              mt: 0,
              minWidth: {
                xs: "6rem",
                sm: "6.875rem",
              },
              color: "white",
              border: "none",
            }}
          >
            <Select
              displayEmpty
              value={String(currentYear)}
              onChange={(e) => {
                setToolTipIndex(-1);
                setCurrentYear(e.target.value);
              }}
              sx={{
                ...selectStyle,
                color: "black",
                borderRadius: "0px",
                backgroundColor: "white",
                border: "none",
                fontSize: {
                  xs: "0.75rem",
                  sm: "0.875rem",
                  md: "1rem",
                },
                margin: "0px",
                "& p": {
                  fontSize: {
                    xs: "0.875rem",
                    sm: "1rem",
                    md: "1.25rem",
                  },
                },
                "& .MuiSelect-icon": {
                  color: "black",
                  marginRight: "0.3125rem",
                  fontSize: {
                    xs: "1.5rem",
                    sm: "1.75rem",
                    md: "1.875rem",
                  },
                },
                "&:hover": {
                  backgroundColor: "transparent",
                },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={menuProps}
            >
              {leagueYears.map((val) => (
                <MenuItem value={val} sx={menuStyle}>
                  <Typography
                    sx={{
                      ...menuText,
                      fontSize: {
                        xs: "0.75rem",
                        sm: "0.875rem",
                        md: "1rem",
                      },
                    }}
                  >
                    {formatText(String(val))}
                  </Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>
      <Box
        display="flex"
        justifyContent={{
          xs: "center",
          sm: "space-between",
        }}
        alignItems="center"
        width="100%"
        flexWrap="wrap"
        gap={1}
        mt={1}
        ref={containerRef}
      >
        {awardsData?.map((item: any, index) => {
          const totalMedals = Number(item?.value.score);
          return (
            <HtmlTooltip
              key={index}
              placement="top"
              disableFocusListener
              disableHoverListener
              disableTouchListener
              open={index === currentToolTipIndex && totalMedals !== 0}
              PopperProps={{
                modifiers: [
                  {
                    name: "preventOverflow",
                    options: {
                      boundary: "window",
                      padding: 8,
                    },
                  },
                  {
                    name: "flip",
                    options: {
                      fallbackPlacements: ["top-end"],
                    },
                  },
                ],
              }}
              sx={{
                ".MuiTooltip-tooltip": {
                  maxWidth: { xs: "90vw", sm: "46.875rem" },
                  width: "100%",
                  height: "100%",
                  overflow: "auto",
                  maxHeight: "26.875rem",
                  backgroundColor: "white",
                  margin: 0,
                  padding: 0,
                  border: "none",
                  boxShadow:
                    "0.0625rem 0.0625rem 0.625rem 0.0625rem rgba(0,0,0,0.2)",
                },
              }}
              title={<Box>{item.popOver}</Box>}
            >
              <Box
                display="flex"
                justifyContent="flex-start"
                alignItems="flex-start"
                flexWrap="wrap"
                width={{
                  xs: "100%",
                  sm: "47%",
                  md: "30%",
                }}
                padding={1}
                bgcolor={item.bg}
                borderRadius="0.625rem"
                sx={{
                  cursor: "pointer",
                  transition: "transform 0.2s",
                  "&:hover": {
                    transform: "scale(1.02)",
                  },
                }}
                onClick={() => {
                  if (
                    currentToolTipIndex !== -1 &&
                    currentToolTipIndex === index
                  ) {
                    setToolTipIndex(-1);
                  } else {
                    setToolTipIndex(index);
                  }
                }}
              >
                <Box
                  component="img"
                  src={item.imgSrc}
                  alt={item.label}
                  sx={{
                    height: { xs: "3rem", sm: "3.75rem" },
                    width: { xs: "3rem", sm: "3.75rem" },
                    mr: 1.5,
                  }}
                />
                <Box textAlign="left">
                  <Typography
                    variant="h6"
                    sx={{
                      fontSize: { xs: "1.125rem", sm: "1.25rem", md: "1.5rem" },
                    }}
                  >
                    {item.value}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: { xs: "0.875rem", sm: "1rem" },
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>
              </Box>
            </HtmlTooltip>
          );
        })}
      </Box>
    </Box>
  );
};

export default Awards;
