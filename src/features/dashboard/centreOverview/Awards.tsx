import { useEffect, useRef, useState } from "react";
import {
  Box,
  Divider,
  FormControl,
  MenuItem,
  Select,
  Typography,
  styled,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import Tooltip, { TooltipProps, tooltipClasses } from "@mui/material/Tooltip";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
import bronze from "/assets/images/bronze.png";
import silver from "/assets/images/silver.png";
import gold from "/assets/images/gold.png";
import { getAllCentreReq, getCentreAwardsReq } from "./service/https";
import { formatText } from "../types";
import { getAwardsYearsReq } from "../../aethleteDashboard/services/http";
import CountUp from "react-countup";

interface AwardData {
  imgSrc: string;
  label: string;
  value: any;
  bg: string;
  valuename?: string;
  popOver?: any;
  score?: number;
}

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

const Awards = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  const [isCenterSelected, setIsCenterSelected] = useState<string>("tinplate");
  const [centerFilterList, setCenterFilterList] = useState<string[]>([]);
  const [centerAwardsList, setCenterAwardsList] = useState<any[]>([]);
  const [awardsData, setAwardsData] = useState<AwardData[]>([]);
  const [currentToolTipIndex, setToolTipIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [currentYear, setCurrentYear] = useState(
    String(new Date().getFullYear())
  );
  const [leagueYears, setLeagueYears] = useState([]);

  const handleChange = (event: any) => {
    setToolTipIndex(-1);
    setIsCenterSelected(event.target.value);
  };

  const fetchAllCenterList = async () => {
    try {
      const getAllCenterList = await getAllCentreReq({});
      setCenterFilterList(getAllCenterList?.centre);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchCenterAwardsList = async () => {
    try {
      const getAllCenterList = await getCentreAwardsReq({
        centre: isCenterSelected,
        year: currentYear,
      });
      setCenterAwardsList([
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

  const fetchAwardsYear = async () => {
    try {
      const awardsFilterYears: any = await getAwardsYearsReq();
      setLeagueYears(awardsFilterYears);
      setCurrentYear(awardsFilterYears.sort().reverse()[0]);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const updatedAwardsData: AwardData[] = [
      {
        imgSrc: gold,
        label: "Gold",
        value: <CountUp end={centerAwardsList[0]?.totalGold?.gold || 0} />,
        bg: "rgba(255, 201, 42, 1)",
        score: Number(centerAwardsList[0]?.totalBronze?.bronze),
        popOver: centerAwardsList[0]?.totalGold?.gold !== 0 && (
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
                {centerAwardsList &&
                  centerAwardsList[0]?.totalGold?.leagues?.map(
                    (val: any, idx: number) => (
                      <Typography key={idx} mb={1.3}>
                        {formatText(val)}
                        <strong> ({currentYear})</strong>
                      </Typography>
                    )
                  )}
              </Box>
            </Box>
          </div>
        ),
      },
      {
        imgSrc: silver,
        label: "Silver",
        value: (
          <CountUp
            end={Number(centerAwardsList[0]?.totalSilver?.silver) || 0}
          />
        ),
        bg: "rgba(229, 229, 229, 1)",
        score: Number(centerAwardsList[0]?.totalSilver?.silver),
        popOver: Number(centerAwardsList[0]?.totalSilver?.silver) !== 0 && (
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
                {centerAwardsList &&
                  centerAwardsList[0]?.totalSilver?.leagues?.map(
                    (val: any, idx: number) => (
                      <Typography key={idx} mb={1.3}>
                        {formatText(val)}
                        <strong> ({currentYear})</strong>
                      </Typography>
                    )
                  )}
              </Box>
            </Box>
          </div>
        ),
      },
      {
        imgSrc: bronze,
        label: "Bronze",
        score: Number(centerAwardsList[0]?.totalBronze?.bronze),
        value: (
          <CountUp
            end={Number(centerAwardsList[0]?.totalBronze?.bronze) || 0}
          />
        ),
        bg: "rgba(235, 193, 125, 1)",
        popOver: Number(centerAwardsList[0]?.totalBronze?.bronze) !== 0 && (
          <div
            style={{
              overflowX: "auto",
              width: "100%",
            }}
          >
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
                {centerAwardsList &&
                  centerAwardsList[0]?.totalBronze?.leagues?.map(
                    (val: any, idx: number) => (
                      <Typography key={idx} mb={1.3}>
                        {formatText(val)}
                        <strong> ({currentYear})</strong>
                      </Typography>
                    )
                  )}
              </Box>
            </Box>
          </div>
        ),
      },
    ];
    setAwardsData(updatedAwardsData);
  }, [centerAwardsList]);

  useEffect(() => {
    fetchAllCenterList();
    fetchAwardsYear();
  }, []);

  useEffect(() => {
    fetchCenterAwardsList();
  }, [isCenterSelected, currentYear]);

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

  // Responsive award width based on screen size
  const getAwardWidth = () => {
    if (isMobile) return "100%";
    if (isTablet) return "48%";
    return "30%";
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      sx={{
        bgcolor: "white",
        borderRadius: 5,
        height: "auto",
        minHeight: "10rem",
        width: "100%",
        border: "1px solid rgba(0, 0, 0, 0.1)",
        boxShadow: "0px 0px 0.625rem 0.0625rem rgba(0, 0, 0, 0.1)",
        padding: {
          xs: "0.625rem 0.9375rem 0.8125rem",
          sm: "0.625rem 0.9375rem 0.8125rem 1.25rem",
          md: "0.625rem 0.9375rem 0.8125rem 1.25rem",
        },
      }}
    >
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        width="100%"
        flexWrap="wrap"
        gap={isMobile ? 1 : 0}
      >
        <Typography
          fontSize={{ xs: "1.125rem", sm: "1.25rem" }}
          fontWeight={600}
        >
          Awards
        </Typography>
        <Box
          display="flex"
          justifyContent={isMobile ? "flex-start" : "right"}
          alignItems="center"
          flexWrap="wrap"
          gap={1}
        >
          <FormControl
            sx={{
              minWidth: { xs: "100%", sm: "4.375rem" },
              width: "auto",
              maxWidth: "100%",
              color: "black",
            }}
          >
            <Select
              value={isCenterSelected}
              onChange={handleChange}
              displayEmpty
              sx={{
                ...selectStyle,
                m: 0,
                color: "black",
                backgroundColor: "white",
                border: "none",
                margin: "0px !important",
                "& p": {
                  fontSize: { xs: "0.875rem", sm: "1rem", md: "1.25rem" },
                },
                "& .MuiSelect-icon": {
                  color: "black",
                  marginRight: "0.3125rem",
                  fontSize: { xs: "1.5rem", sm: "1.875rem" },
                },
                "&:hover": {
                  backgroundColor: "white",
                },
                fontSize: { xs: "0.875rem", sm: "1rem" },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={menuProps}
            >
              {centerFilterList?.map((item: any) => (
                <MenuItem key={item} value={item} sx={menuStyle}>
                  <Typography
                    sx={{
                      ...menuText,
                      fontSize: { xs: "0.875rem", sm: "1rem" },
                    }}
                  >
                    {formatText(item)}
                  </Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl
            sx={{
              mt: 0,
              minWidth: { xs: "100%", sm: "6.875rem" },
              color: "white",
              border: "none",
            }}
          >
            <Select
              displayEmpty
              value={String(currentYear)}
              onChange={e => {
                setToolTipIndex(-1);
                setCurrentYear(e.target.value);
              }}
              sx={{
                ...selectStyle,
                color: "black",
                borderRadius: "0px",
                backgroundColor: "white",
                border: "none",
                fontSize: { xs: "0.875rem", sm: "1rem" },
                margin: "0px",
                "& p": {
                  fontSize: { xs: "0.875rem", sm: "1rem", md: "1.25rem" },
                },
                "& .MuiSelect-icon": {
                  color: "black",
                  marginRight: "0.3125rem",
                  fontSize: { xs: "1.5rem", sm: "1.875rem" },
                },
                "&:hover": {
                  backgroundColor: "transparent",
                },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={menuProps}
            >
              {leagueYears.map(val => (
                <MenuItem key={val} value={val} sx={menuStyle}>
                  <Typography
                    sx={{
                      ...menuText,
                      fontSize: { xs: "0.875rem", sm: "1rem" },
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
        justifyContent="space-between"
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
                width={getAwardWidth()}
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
