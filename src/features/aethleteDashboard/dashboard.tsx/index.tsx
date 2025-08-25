/** @format */

import { Box, Grid2 } from "@mui/material";
import FocusGroup from "./FocusGroup";
import ProgressGraph from "./ProgressGraph";
import Attendance from "./Attendance";
import Awards from "./Awards";
import AthleteTable from "./Table";
import { BmiBox } from "./Bmi";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import Sidepanel from "../../../common/Drawer";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AthleteDetails, formatText } from "../../dashboard/types";
import { getAthleteListReq } from "../../coachDashboard/services/https";
import { useAuthContext } from "../../hooks/AuthContext";
import { AthleteProvider } from "../hooks/AthleteContext";

const DashboardAthlete = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const urlParams = useParams();
  const { isLogin } = useAuthContext();
  const [athleteList, setAthleteList] = useState<any[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<string>("");
  const toggleDrawer = () => {
    setOpen(prev => !prev);
  };

  const handleAthleteClick = (id: any) => {
    navigate(`/dashboard/athlete/${id}`);
  };
  const fetchAthleteList = async () => {
    try {
      const athleteDataList: AthleteDetails[] = await getAthleteListReq({
        group: selectedGroup,
      });
      const athleteData: any = athleteDataList?.map((val: any) => ({
        profileImg: val?.profileImg,
        id: val?.id,
        athleteName: formatText(`${val?.athleteName}`),
      }));
      setAthleteList(athleteData);

      if (athleteData.length > 0 && !urlParams?.id && !isLogin) {
        navigate(`athlete/${athleteData[0].id}`);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleGroupClick = (group: string) => {
    setSelectedGroup(group);

    setOpen(false);
  };
  useEffect(() => {
    fetchAthleteList();
  }, [selectedGroup]);
  return (
    <>
      <AthleteProvider>
        <Grid2
          container
          spacing={2}
          padding={5}
          sx={{ flexWrap: "wrap" }}
          position={"relative"}
        >
          <Box
            position={"absolute"}
            top={10}
            left={-6}
            height={"40px"}
            width={"40px"}
            borderRadius={"10px"}
            bgcolor={"#29A9A2"}
            color={"white"}
            display={"flex"}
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
            <Box height={"100%"}>
              <FocusGroup />
            </Box>
          </Grid2>
          <Grid2 size={{ xs: 12, md: 7.5 }}>
            <Box height={"254px"} mb={4}>
              <ProgressGraph />
            </Box>

            <Box display="flex" gap={2} mt={4.375}>
              <Box flex={1}>
                <Attendance />
              </Box>
              <Box flex={1}>
                <Awards />
              </Box>
            </Box>
          </Grid2>

          <Grid2 size={{ xs: 12, md: 9 }} mt={3}>
            <Box>
              <AthleteTable />
            </Box>
          </Grid2>
          <Grid2 size={{ xs: 12, md: 3 }} mt={3}>
            <Box>
              <BmiBox />
            </Box>
          </Grid2>
        </Grid2>
        <Sidepanel
          open={open}
          toggleDrawer={toggleDrawer}
          athleteList={athleteList}
          handleGroupClick={handleGroupClick}
          selectedGroup={selectedGroup}
          handleClick={handleAthleteClick}
        />
      </AthleteProvider>
    </>
  );
};

export default DashboardAthlete;
