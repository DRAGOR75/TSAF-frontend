/** @format */

import { Box, Grid2 } from "@mui/material";
import Record from "../Components/Record";
import FocusGroupCoach from "../Components/FocusGroupCoach";
import MonthTreadCoach from "../Components/MonthTreadCoach";
import ProgressGraphCoach from "../Components/ProgressGraphCoach";
import Sidepanel from "../../../common/Drawer";
import { useEffect, useState } from "react";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { AthleteDetails, formatText } from "../../dashboard/types";
import { getAthleteListReq } from "../services/https";
import { useNavigate, useParams } from "react-router-dom";
import TrendsGraphCoach from "../Components/TrendsGraphCoach";
import AwardsAchievement from "../coachGrassRoot/awardsAchievement";
import { getAwardsYearsReq } from "../../aethleteDashboard/services/http";
const FocusGroupCoachDashboard = () => {
  const [open, setOpen] = useState(false);
  const [leagueYearArr, setLeagueYearArr] = useState([]);
  const [currentLeagueYear, setLeagueYear] = useState("");
  const navigate = useNavigate();
  const [athleteList, setAthleteList] = useState<any[]>([]);
  const toggleDrawer = () => {
    setOpen(prev => !prev);
  };
  const urlParams = useParams();
  const handleAthleteClick = (id: any) => {
    navigate(`/focus-group/athlete/${id}`);
  };
  const fetchAthleteList = async () => {
    try {
      const athleteDataList: AthleteDetails[] = await getAthleteListReq({
        group: "focus-group",
      });
      const athleteData = athleteDataList?.map((val: any) => ({
        profileImg: val?.profileImg,
        id: val?.id,
        athleteName: formatText(`${val?.athleteName}`),
      }));
      setAthleteList(athleteData);
      if (athleteData.length > 0 && !urlParams?.id) {
        navigate(`/focus-group/athlete/${athleteData[0].id}`);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAthleteList();
    fetchAwardsYear();
  }, []);

  const fetchAwardsYear = async () => {
    try {
      const awardsFilterYears: any = await getAwardsYearsReq();
      setLeagueYearArr(awardsFilterYears.sort().reverse());
      setLeagueYear(awardsFilterYears.sort().reverse()[0]);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <Grid2 container spacing={2} padding={4} pb={2} position="relative">
        <Box
          position="absolute"
          top={10}
          left={-10}
          height="40px"
          width="40px"
          borderRadius="10px"
          bgcolor="#29A9A2"
          display="flex"
          justifyContent="center"
          alignItems="center"
          textAlign="center"
          sx={{ cursor: "pointer" }}
          boxShadow="0px 0px 10px 1px rgba(0,0,0,0.1)"
          onClick={toggleDrawer}
          color="white"
        >
          <KeyboardArrowRightIcon />
        </Box>

        <Grid2 size={{ xs: 12, md: 4.5 }}>
          <Grid2 container spacing={2}>
            <Grid2 size={{ xs: 12 }} sx={{ width: "100% !important" }}>
              <Box>
                <FocusGroupCoach />
              </Box>
            </Grid2>
            <Grid2 size={{ xs: 12, md: 4.5 }} sx={{ width: "100% !important" }}>
              <Box>
                <ProgressGraphCoach />
              </Box>
            </Grid2>
          </Grid2>
        </Grid2>

        <Grid2 size={{ xs: 12, md: 7.5 }}>
          <Grid2 container spacing={2}>
            <Grid2 size={{ xs: 12, md: 4.5 }} sx={{ width: "100% !important" }}>
              <Box mb={0}>
                <AwardsAchievement
                  currentYear={currentLeagueYear}
                  onchangeYear={(e: any) => setLeagueYear(e.target.value)}
                  years={leagueYearArr}
                />
              </Box>
            </Grid2>

            <Grid2
              container
              spacing={2}
              sx={{ display: "flex", width: "100% !important" }}
            >
              <Grid2
                size={{ xs: 12, md: 6 }}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  width: "calc(50% - 8px) !important",
                }}
              >
                <Box width="100%">
                  <TrendsGraphCoach />
                </Box>
              </Grid2>

              <Grid2
                size={{ xs: 12, md: 6 }}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  width: "calc(50% - 8px) !important",
                }}
              >
                <Box width="100%">
                  <MonthTreadCoach />
                </Box>
              </Grid2>
            </Grid2>

            <Grid2 container spacing={2} sx={{ width: "100% !important" }}>
              <Grid2 size={{ xs: 12, md: 8 }} sx={{ width: "100% !important" }}>
                <Box
                  flex="1.5"
                  display="flex"
                  flexDirection="column"
                  sx={{ width: "100%" }}
                >
                  <Record
                    height="450px"
                    currentYear={currentLeagueYear}
                    onchangeYear={(e: any) => setLeagueYear(e.target.value)}
                    years={leagueYearArr}
                  />
                </Box>
              </Grid2>
            </Grid2>
          </Grid2>
        </Grid2>
      </Grid2>
      <Sidepanel
        open={open}
        toggleDrawer={toggleDrawer}
        athleteList={athleteList}
        handleClick={handleAthleteClick}
        title="FocusGroup"
      />
    </>
  );
};

export default FocusGroupCoachDashboard;
