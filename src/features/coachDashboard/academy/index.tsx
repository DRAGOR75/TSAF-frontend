/** @format */

import { Box, Grid2 } from "@mui/material";
import Calendar from "./Calander";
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
import { getAwardsYearsReq } from "../../aethleteDashboard/services/http";
const AcademyCoach = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const [athleteList, setAthleteList] = useState<any[]>([]);
  const [leagueYearArr, setLeagueYearArr] = useState([]);
  const urlParams = useParams();
  const [currentLeagueYear, setLeagueYear] = useState("");
  const fetchAwardsYear = async () => {
    try {
      const awardsFilterYears: any = await getAwardsYearsReq();
      setLeagueYearArr(awardsFilterYears.sort().reverse());
      setLeagueYear(awardsFilterYears.sort().reverse()[0]);
    } catch (error) {
      console.log(error);
    }
  };
  const toggleDrawer = () => {
    setOpen(prev => !prev);
  };

  const handleAthleteClick = (id: any) => {
    navigate(`/academy/athlete/${id}`);
  };
  const fetchAthleteList = async () => {
    try {
      const athleteDataList: AthleteDetails[] = await getAthleteListReq({
        group: "academy",
      });
      const athleteData = athleteDataList?.map((val: any) => ({
        profileImg: val?.profileImg,
        id: val?.id,
        athleteName: formatText(`${val?.athleteName}`),
      }));
      setAthleteList(athleteData);
      if (athleteData.length > 0 && !urlParams?.id) {
        navigate(`/academy/athlete/${athleteData[0].id}`);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAthleteList();
    fetchAwardsYear();
  }, []);
  return (
    <>
      <Grid2 container spacing={2} padding={4} position={"relative"}>
        <Box
          position={"absolute"}
          top={10}
          left={-10}
          height={"40px"}
          width={"40px"}
          borderRadius={"10px"}
          bgcolor={"#29A9A2"}
          display={"flex"}
          color={"white"}
          justifyContent={"center"}
          alignItems={"center"}
          textAlign={"center"}
          sx={{ cursor: "pointer" }}
          boxShadow={"0px 0px 10px 1px rgba(0,0,0,0.1)"}
          onClick={toggleDrawer}
        >
          <KeyboardArrowRightIcon />
        </Box>
        <Grid2 size={{ xs: 12, md: 4.5 }}>
          <Box mb={3}>
            <FocusGroupCoach />
          </Box>
          <Box mt={4}>
            <ProgressGraphCoach />
          </Box>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 7.5 }}>
          <Box mb={2}>
            <Calendar />
          </Box>
          <Grid2 container spacing={2}>
            <Grid2
              sx={{
                width: "49.3% !important",
              }}
            >
              {/* <Box mb={1} width={"520px"}>
                <TrendsGraphCoach />
              </Box> */}
              <Box mt={2}>
                <MonthTreadCoach />
              </Box>
            </Grid2>
            <Grid2
              sx={{
                width: "49.3% !important",
              }}
            >
              <Box mt={2}>
                <Record
                  height="584px"
                  currentYear={currentLeagueYear}
                  onchangeYear={(e: any) => setLeagueYear(e.target.value)}
                  years={leagueYearArr}
                />
              </Box>
            </Grid2>
          </Grid2>
        </Grid2>
      </Grid2>
      <Sidepanel
        open={open}
        toggleDrawer={toggleDrawer}
        athleteList={athleteList}
        handleClick={handleAthleteClick}
        title="Academy"
      />
    </>
  );
};

export default AcademyCoach;
