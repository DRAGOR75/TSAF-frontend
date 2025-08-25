/** @format */

import { Box, Grid2, Typography } from "@mui/material";
import TopCenter from "./TopCenter";
import TopAttdanceChart from "./TopAttdanceGraph";
import Awards from "./Awards";
import WeeklyTrend from "./monthlyTrend";
import TopCoaches from "../overview/TopCoaches";
import RadarGraph from "./RadarGraph";
const CenterOverview = () => {
  return (
    <>
      <Grid2
        container
        spacing={2}
        justifyContent="center"
        alignItems="center"
        sx={{ padding: "40px 40px 0px 40px" }}
      >
        <Grid2 size={{ xs: 12, md: 4 }}>
          <Typography variant="h5" fontWeight={600} mb={3}>
            Top Centres Attendance
          </Typography>
          <Box>
            <TopAttdanceChart />
          </Box>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 4 }}>
          <Typography variant="h5" fontWeight={600} mb={3}>
            Monthly Top Performer
          </Typography>
          <Box mb={3}>
            <WeeklyTrend />
          </Box>
          <Box mt={2}>
            <Awards />
          </Box>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 4 }}>
          <Typography variant="h5" fontWeight={600} mb={3}>
            Centre Performance Radar
          </Typography>
          <Box>
            <RadarGraph />
          </Box>
        </Grid2>
      </Grid2>
      <Grid2
        container
        justifyContent="flex-start"
        alignItems="centre"
        spacing={2}
        mt={1.5}
        sx={{ padding: "10px 40px 40px 40px" }}
      >
        <Grid2 size={{ xs: 12, md: 4 }}>
          <Box>
            <TopCoaches />
          </Box>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 8 }}>
          <Box
            sx={{
              backgroundColor: "white",
            }}
          >
            <TopCenter />
          </Box>
        </Grid2>
      </Grid2>
    </>
  );
};

export default CenterOverview;
