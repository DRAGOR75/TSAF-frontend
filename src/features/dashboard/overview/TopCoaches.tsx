import {
  Typography,
  Box,
  FormControl,
  MenuItem,
  Select,
  Avatar,
} from "@mui/material";
import { useEffect, useState } from "react";
import { DashboardDetails, formatText } from "../types";
import { getTopCoachReq } from "./services/http";
import {
  selectStyle,
  menuProps,
  menuStyle,
  menuText,
} from "../../../common/Style";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { getAwardsYearsReq } from "../../aethleteDashboard/services/http";
import CountUp from "react-countup";
import { stringAvatar } from "../../../utils";

const TopCoaches = () => {
  const [topCoachData, setTopCoachData] = useState<any>([]);
  const [currentYear, setCurrentYear] = useState(
    String(new Date().getFullYear())
  );
  const [leagueYears, setLeagueYears] = useState([]);
  const fetchAwardsYear = async () => {
    try {
      const awardsFilterYears: any = await getAwardsYearsReq();
      setLeagueYears(() => awardsFilterYears);
      setCurrentYear(() => awardsFilterYears.sort().reverse()[0]);
    } catch (error) {
      console.log(error);
    }
  };
  const fetchTopCoachDataList = async () => {
    if (currentYear) {
      try {
        const grassRootList: any = await getTopCoachReq({ year: currentYear });

        const TopCoachDataList = await grassRootList?.map(
          (val: DashboardDetails) => ({
            coachName: formatText(val?.coachName),
            totalMedals: val?.totalMedals,
          })
        );

        setTopCoachData(TopCoachDataList);
      } catch (error) {
        console.log(error);
      }
    }
  };
  useEffect(() => {
    fetchAwardsYear();
  }, []);
  useEffect(() => {
    fetchTopCoachDataList();
  }, [leagueYears, currentYear]);
  return (
    <>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Typography variant="h5" fontWeight={600}>
          Top Coaches
        </Typography>
        <FormControl
          sx={{
            mt: 0.8,
            color: "white",
            border: "none",
          }}
        >
          <Select
            displayEmpty
            value={String(currentYear)}
            onChange={(e) => {
              setCurrentYear(e.target.value);
            }}
            sx={{
              ...selectStyle,
              color: "black",
              borderRadius: "0px",
              padding: "0px 15px",
              backgroundColor: "white",
              border: "none",
              fontSize: "2px",
              margin: "0px !important",
              "& p": { fontSize: "20px" },
              "& .MuiSelect-icon": {
                color: "black",
                marginRight: "5px",
                fontSize: "30px",
              },
              "&:hover": {
                backgroundColor: "transparent",
              },
            }}
            IconComponent={KeyboardArrowDownIcon}
            MenuProps={menuProps}
          >
            {leagueYears.map((val, index) => (
              <MenuItem key={index} value={val} sx={menuStyle}>
                <Typography sx={menuText}>{formatText(String(val))}</Typography>
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          rowGap: 1.5,
          width: "100%",
          height: "422px",
          maxHeight: "450px",
          minHeight: "445px",
          backgroundColor: "rgba(232, 233, 255, 1)",
          padding: "12px",
          borderRadius: "20px",
          border: "1px solid rgb(0, 0, 0, 0.1)",
          boxShadow: "0px 0px 10px 1px rgb(0, 0, 0, 0.1)",
          overflowY: "auto",
          "&::-webkit-scrollbar": {
            height: "1px",
            width: "5px",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#29A9A2",
            borderRadius: "10px",
            height: "1px",
          },
          "&::-webkit-scrollbar-thumb:hover": {
            backgroundColor: "#29A9A2",
          },
        }}
      >
        {topCoachData.map((item: any, index: number) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "5px 25px",
              bgcolor: "white",
              borderRadius: "20px",
              flexWrap: "wrap",
            }}
          >
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"center"}
              width={"30%"}
            >
              <Typography variant="h5" mr={5}>
                #{index + 1}
              </Typography>
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {item?.profileImg ? (
                  <Avatar
                    src={item.profileImg}
                    sx={{ borderRadius: "50%", height: "42px", width: "42px" }}
                  />
                ) : (
                  <Avatar
                    {...stringAvatar(item.coachName)}
                    sx={{ borderRadius: "50%", height: "42px", width: "42px" }}
                  />
                )}
                <Typography variant="body1" marginTop={1} textAlign={"center"}>
                  {item.coachName}
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start",
              }}
            >
              <Typography variant="h4" fontWeight={550}>
                <CountUp end={item.totalMedals} />
              </Typography>
              <Typography variant="h6" marginTop={1}>
                Max Awards Won
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </>
  );
};

export default TopCoaches;
