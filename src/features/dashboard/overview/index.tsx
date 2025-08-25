import { Box } from "@mui/material";
import TopCoaches from "./TopCoaches";
import Athlete from "./Athlete";
import { UpdateData } from "./UpdateData";
import VerticalBarChart from "./VerticalBarChart";
import LeaderBoard from "./LeaderBoard";
import LineGraph from "./LinearGraph";
import Grid from "@mui/material/Grid";
import { useState } from "react";

const Overview = () => {
  const groupArr = [
    { label: "Academy", value: "academy" },
    { label: "Grassroot", value: "grassroot" },
    { label: "focus Group", value: "focus-group" },
  ];
  const [currentGroup, setCurrentGroup] = useState({
    label: "Grassroot",
    value: "grassroot",
  });
  return (
    <>
      <Grid
        container
        spacing={2}
        justifyContent="center"
        alignItems="center"
        sx={{ padding: "10px 40px 0px 40px" }}
      >
        {/* Left Column */}
        <Grid item xs={12} md={4} sx={{ paddingLeft: "0px" }}>
          <Box
            bgcolor={"white"}
            width={"100%"}
            height={"544px"}
            mr={"10%"}
            padding={1.8}
            borderRadius={5}
            overflow={"hidden"}
            border={"1px solid rgb(0,0,0,0.1)"}
            boxShadow={"0px 0px 10px 1px rgb(0,0,0,0.1)"}
          >
            {/* <Graph /> */}
            <LineGraph
              changeGroup={(e: any) => {
                const selectedGroup: any = groupArr.find(
                  val => val?.value === e
                );
                setCurrentGroup({ ...selectedGroup });
              }}
            />
          </Box>
        </Grid>

        {/* Middle Column */}
        <Grid item xs={12} md={4}>
          <Box
            mb={0}
            sx={{
              bgcolor: "white",
              borderRadius: 5,
              height: "254px",
              border: "1px solid rgb(0,0,0,0.1)",
              boxShadow: "0px 0px 10px 1px rgb(0,0,0,0.1)",
            }}
          >
            <VerticalBarChart groupVal={currentGroup?.value} />
          </Box>

          <Box mt={"24px"}>
            <UpdateData />
          </Box>
        </Grid>

        {/* Right Column */}
        <Grid item xs={12} md={4}>
          <Box>
            <LeaderBoard groupVal={currentGroup?.value} />
          </Box>
        </Grid>
      </Grid>

      <Grid
        container
        justifyContent="flex-start"
        alignItems="centre"
        spacing={2}
        sx={{ padding: "10px 40px 40px 40px" }}
      >
        <Grid item xs={12} md={4}>
          <Box>
            <TopCoaches />
          </Box>
        </Grid>
        <Grid item xs={12} md={8}>
          <Box>
            <Athlete group={currentGroup.value} />
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

export default Overview;
