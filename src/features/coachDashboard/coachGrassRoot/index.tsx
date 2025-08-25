/** @format */

import { Box, Grid2 } from "@mui/material";

import Record from "../Components/Record";
import FocusGroupCoach from "../Components/FocusGroupCoach";
import TrendsGraphCoach from "../Components/TrendsGraphCoach";
import MonthTreadCoach from "../Components/MonthTreadCoach";
import ProgressGraphCoach from "../Components/ProgressGraphCoach";
import AwardsAchievement from "./awardsAchievement";
import { useEffect, useState } from "react";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { AthleteDetails, formatText } from "../../dashboard/types";
import { getAthleteListReq } from "../services/https";
import Sidepanel from "../../../common/Drawer";
import { useNavigate, useParams } from "react-router-dom";
import { getAwardsYearsReq } from "../../aethleteDashboard/services/http";

const CoachGrassRoot = () => {
  const [open, setOpen] = useState(false);
  const [leagueYearArr, setLeagueYearArr] = useState([]);
  const [currentLeagueYear, setLeagueYear] = useState("");
  const navigate = useNavigate();
  const [athleteList, setAthleteList] = useState<any[]>([]);
  const urlParams = useParams();
  const toggleDrawer = () => {
    setOpen(prev => !prev);
  };
  const handleAthleteClick = (id: any) => {
    navigate(`/grassroot/athlete/${id}`);
  };
  const fetchAthleteList = async () => {
    try {
      const athleteDataList: AthleteDetails[] = await getAthleteListReq({
        group: "grassroot",
      });
      const athleteData = athleteDataList?.map((val: any) => ({
        profileImg: val?.profileImg,
        id: val?.id,
        athleteName: formatText(`${val?.athleteName}`),
      }));
      setAthleteList(athleteData);
      if (athleteData.length > 0 && !urlParams?.id) {
        navigate(`/grassroot/athlete/${athleteData[0].id}`);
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
      <Grid2 container spacing={2} padding={4} pb={2} position={"relative"}>
        <Box
          position={"absolute"}
          top={10}
          left={-10}
          height={"40px"}
          width={"40px"}
          borderRadius={"10px"}
          bgcolor={"#29A9A2"}
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          textAlign={"center"}
          sx={{ cursor: "pointer" }}
          boxShadow={"0px 0px 10px 1px rgba(0,0,0,0.1)"}
          onClick={toggleDrawer}
          color={"white"}
        >
          <KeyboardArrowRightIcon />
        </Box>
        <Grid2 size={{ xs: 12, md: 4.5 }}>
          <Box>
            <FocusGroupCoach />
          </Box>
          <Box mt={4}>
            <ProgressGraphCoach />
          </Box>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 7.5 }}>
          <Grid2 container spacing={2}>
            <Grid2 size={{ xs: 12 }}>
              <Box mb={0}>
                <AwardsAchievement
                  currentYear={currentLeagueYear}
                  onchangeYear={(e: any) => setLeagueYear(e.target.value)}
                  years={leagueYearArr}
                />
              </Box>
            </Grid2>

            <Grid2 container spacing={2} width={"100%"}>
              <Grid2
                size={{ xs: 12, md: 8 }}
                sx={{ width: "49.3% !important" }}
              >
                <Box>
                  <TrendsGraphCoach />
                </Box>
              </Grid2>
              <Grid2
                size={{ xs: 12, md: 4 }}
                sx={{ width: "49.3% !important" }}
              >
                <Box>
                  <MonthTreadCoach />
                </Box>
              </Grid2>
            </Grid2>

            <Grid2 container spacing={2}>
              {/* <Grid2 size={5} width={"500px"}>
                <Box mb={3}>
                  <GrassrootAttdance />
                </Box>
              </Grid2> */}
              <Grid2 size={{ xs: 12, md: 8 }}>
                <Box mb={2} mt={2} width={"1146px"}>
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
        title="Grassroot"
      />
    </>
  );
};

export default CoachGrassRoot;
