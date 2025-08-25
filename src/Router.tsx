/** @format */
import Academy from "./features/dashboard/academy";
import Grassroot from "./features/dashboard/grassroot";
import GrassrootsCenter from "./features/dashboard/grassrootscentre/index.tsx";
import FocusGroup from "./features/dashboard/focusgroup";
import Overview from "./features/dashboard/overview";
import Food from "./features/aethleteDashboard/food/index";
import AcademyCoach from "./features/coachDashboard/academy";
import DashboardAthlete from "./features/aethleteDashboard/dashboard.tsx";
import { Navbar } from "./components/Navbar.tsx";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuthContext } from "./features/hooks/AuthContext.tsx";
import CenterOverview from "./features/dashboard/centreOverview/index.tsx";

import CoachGrassRoot from "./features/coachDashboard/coachGrassRoot/index.tsx";
import LeaderBoardList from "./features/dashboard/leaderBoard/index.tsx";
import FocusGroupCoachDashboard from "./features/coachDashboard/focusGroup/index.tsx";

const AppRoutes = () => {
  const { role } = useAuthContext();

  return (
    <>
      <Navbar />
      <Routes>
        {role?.includes("admin") ? (
          <>
            <Route path="/" element={<Overview />} />
            <Route path="/centreOverview" element={<CenterOverview />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/grassroot" element={<Grassroot />} />
            <Route path="/grassroots-centre" element={<GrassrootsCenter />} />
            <Route path="/focus-group" element={<FocusGroup />} />
            <Route path="/leaderboard" element={<LeaderBoardList />} />
            <Route path="/dashboard" element={<DashboardAthlete />} />
            <Route
              path="/dashboard/athlete/:id"
              element={<DashboardAthlete />}
            />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        ) : role?.includes("coach") ? (
          <>
            <Route path="/" element={<Navigate to="/academy" />} />
            <Route path="/academy" element={<AcademyCoach />} />
            <Route path="/academy/athlete/:id" element={<AcademyCoach />} />
            <Route path="/focus-group" element={<FocusGroupCoachDashboard />} />
            <Route
              path="/focus-group/athlete/:id"
              element={<FocusGroupCoachDashboard />}
            />
            <Route path="/grassroot/" element={<CoachGrassRoot />} />
            <Route path="/grassroot/athlete/:id" element={<CoachGrassRoot />} />
            <Route path="*" element={<Navigate to="/academy" />} />
          </>
        ) : (
          <>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<DashboardAthlete />} />
            <Route path="/dashboard" element={<DashboardAthlete />} />
            <Route
              path="/dashboard/athlete/:id"
              element={<DashboardAthlete />}
            />
            <Route path="/nutrition" element={<Food />} />
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </>
        )}
      </Routes>
    </>
  );
};

export default AppRoutes;
