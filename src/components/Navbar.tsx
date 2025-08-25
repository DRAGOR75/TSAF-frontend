import { useState } from "react";
import {
  Toolbar,
  Typography,
  IconButton,
  Box,
  Button,
  Popover,
  List,
  ListItem,
  ListItemText,
  Divider,
  Drawer,
  useMediaQuery,
} from "@mui/material";
import { Menu as MenuIcon, Lock } from "@mui/icons-material";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "/assets/images/sport.png";
import { liStyle, paperStyle } from "../common/Style";
import { useAuthContext } from "../features/hooks/AuthContext";
import { formatText } from "../features/dashboard/types";
import LockResetIcon from "@mui/icons-material/LockReset";
import PasswordModal from "../common/ResetPass";

const rolesNavigation: {
  admin: { label: string; path: string }[];
  coach: { label: string; path: string }[];
  user: { label: string; path: string }[];
} = {
  admin: [
    { label: "Overview", path: "/" },
    { label: "Centre/Coach Overview", path: "/centreoverview" },
    { label: "Athlete Information", path: "#" },

    // { label: "Centre Information", path: "/grassroots-centre" },
    { label: "Leaderboard", path: "/leaderboard" },
  ],
  coach: [
    { label: "Academy", path: "/academy" },
    { label: "Focus-group", path: "/focus-group" },
    { label: "Grassroot", path: "/grassroot" },
  ],

  user: [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Nutrition", path: "/nutrition" },
  ],
};

export const Navbar = () => {
  const navigate = useNavigate();
  const { isLogin, role, setRole, setLoginDetail, setLogin, loginDetails } =
    useAuthContext();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const [dropdown, setDropdown] = useState(false);
  const [athleteSubMenu, setAthleteSubMenu] = useState(false);
  const rolePriority: string[] = ["admin", "coach", "user"];
  const selectedRole = rolePriority?.find((r) => role?.includes(r)) || "user";
  const isTablet = useMediaQuery("(max-width: 1369px)");
  const navItems = selectedRole
    ? rolesNavigation[`${selectedRole}` as "admin" | "coach" | "user"]
    : null;

  const handleLinkClick = (path: string) => {
    navigate(path);
    setDropdown(false);
  };

  const getActiveLink = (path: string) => {
    if (selectedRole == "admin") {
      const athletePaths = ["/academy", "/grassroot", "/focus-group"];
      return path === "#"
        ? athletePaths.some((activePath) => location.pathname === activePath)
        : location.pathname === path;
    } else {
      return location.pathname.includes(path);
    }
  };
  const handleDropDown = () => setDropdown(true);
  const handleClose = () => setDropdown(false);
  const handleAthleteSubmenu = () => setAthleteSubMenu(true);
  const handleCloseSubmenu = () => setAthleteSubMenu(false);

  const handleLogout = () => {
    setRole([]);
    setLoginDetail({});
    setLogin(false);
    localStorage.clear();
    navigate("/login");
    handleClose();
  };

  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => {
    setModalOpen(true);
    handleClose();
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };
  return (
    <>
      <Box
        position="relative"
        sx={{ padding: "15px", background: "white", borderBottom: "1px solid" }}
      >
        <Toolbar>
          <Box display="flex" alignItems="center" justifyContent={"center"}>
            <Link to={"/"}>
              <img src={logo} alt="logo images" height={"50px"} />
            </Link>
            <Typography variant="h4" fontWeight={"bold"} component="div" ml={3}>
              Sport Climbing
            </Typography>
          </Box>

          {!isTablet && (
            <>
              <Box
                sx={{
                  height: "60px",
                  width: "3px",
                  borderRadius: "20px",
                  bgcolor: "rgb(0,0,0,0.7)",
                  ml: "50px",
                }}
              ></Box>
              <Box display="flex" gap={2} sx={{ ml: 4 }}>
                {navItems?.map(({ label, path }) => (
                  <Button
                    key={label}
                    disableRipple
                    onMouseEnter={
                      label === "Athlete Information"
                        ? handleAthleteSubmenu
                        : undefined
                    }
                    onClick={() => handleLinkClick(path)}
                    sx={{
                      textTransform: "capitalize",
                      fontSize: "18px",
                      padding: "10px",
                      color:
                        getActiveLink(path) ||
                        (label === "Athlete Information" && athleteSubMenu)
                          ? "black"
                          : "inherit",
                      fontWeight:
                        getActiveLink(path) ||
                        (label === "Athlete Information" && athleteSubMenu)
                          ? "bold"
                          : "normal",
                      borderBottom:
                        getActiveLink(path) ||
                        (label === "Athlete Information" && athleteSubMenu)
                          ? "3px solid #29A9A2"
                          : "3px solid white",
                      "&:hover": {
                        color: "#29A9A2",
                        borderBottom: "3px solid #29A9A2",
                        bgcolor: "transparent",
                      },
                    }}
                  >
                    {label}
                  </Button>
                ))}

                <Popover
                  onClose={handleCloseSubmenu}
                  open={athleteSubMenu}
                  anchorReference="anchorPosition"
                  anchorPosition={{ top: 90, left: 850 }}
                  sx={paperStyle}
                >
                  <Box>
                    <List onMouseLeave={handleCloseSubmenu}>
                      <ListItem
                        sx={{
                          ...liStyle,
                          color: getActiveLink("/academy") ? "white" : "#black",
                          backgroundColor: getActiveLink("/academy")
                            ? "#29A9A2"
                            : "white",
                        }}
                        onClick={() => {
                          handleCloseSubmenu();
                          navigate("/academy");
                        }}
                      >
                        <ListItemText primary="Academy" />
                      </ListItem>
                      <Divider />
                      <ListItem
                        sx={{
                          ...liStyle,
                          color: getActiveLink("/focus-group")
                            ? "white"
                            : "#black",
                          backgroundColor: getActiveLink("/focus-group")
                            ? "#29A9A2"
                            : "white",
                        }}
                        onClick={() => {
                          handleCloseSubmenu();

                          navigate("/focus-group");
                        }}
                      >
                        <ListItemText primary="Focus Group" />
                      </ListItem>
                      <Divider />
                      <ListItem
                        sx={{
                          ...liStyle,
                          color: getActiveLink("/grassroot")
                            ? "white"
                            : "#black",
                          backgroundColor: getActiveLink("/grassroot")
                            ? "#29A9A2"
                            : "white",
                        }}
                        onClick={() => {
                          handleCloseSubmenu();

                          navigate("/grassroot");
                        }}
                      >
                        <ListItemText primary="Grassroot" />
                      </ListItem>
                    </List>
                  </Box>
                </Popover>
              </Box>
            </>
          )}
          <Box
            display="flex"
            alignItems="center"
            sx={{ ml: "auto" }}
            color={"#5D5FEF"}
          >
            {isLogin ? (
              <Box
                display="flex"
                alignItems="center"
                onClick={handleDropDown}
                gap={"2px"}
              >
                <Box
                  sx={{
                    height: "50px",
                    width: "50px",
                    backgroundColor: "#29A9A2",
                    borderRadius: "15px",
                    mr: 2,
                    overflow: "hidden",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {loginDetails?.profileImg ? (
                    <img
                      src={loginDetails?.profileImg}
                      alt="user logo"
                      style={{
                        height: "100%",
                        width: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <Typography
                      style={{
                        fontSize: "2rem",
                        fontWeight: "600",
                        color: "#ffffff",
                      }}
                    >
                      {String(
                        loginDetails?.userName?.slice(0, 1)
                      ).toUpperCase()}
                    </Typography>
                  )}
                </Box>
                <Box>
                  <Typography variant="h6" fontWeight="bold" color="black">
                    {formatText(loginDetails?.userName)}
                    <Typography color="rgb(0,0,0,0.5)">
                      {formatText(selectedRole)}
                    </Typography>
                  </Typography>
                </Box>
              </Box>
            ) : (
              <Button
                onClick={() => {
                  navigate("/login");
                }}
                sx={{
                  padding: "6px 20px",
                  height: "50px",
                  backgroundColor: "#29A9A2",
                  borderRadius: "15px",
                  mr: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  color: "white",
                  fontWeight: "600",
                }}
                children={"Login"}
              />
            )}
            <Popover
              onClose={handleClose}
              open={dropdown}
              anchorReference="anchorEl"
              anchorPosition={{ top: 100, left: 1840 }}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              sx={paperStyle}
            >
              <Box>
                <Box
                  display="flex"
                  alignItems="center"
                  onClick={handleDropDown}
                  gap={"2px"}
                  padding={"10px"}
                >
                  <Box
                    sx={{
                      height: "50px",
                      width: "50px",
                      backgroundColor: "rgba(41, 169, 162, 1)",
                      borderRadius: "15px",
                      mr: 2,
                      overflow: "hidden",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {loginDetails?.profileImg ? (
                      <img
                        src={loginDetails?.profileImg}
                        alt="user logo"
                        style={{
                          height: "100%",
                          width: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <Typography
                        style={{
                          fontSize: "2rem",
                          fontWeight: "600",
                          color: "#ffffff",
                        }}
                      >
                        {String(
                          loginDetails?.userName?.slice(0, 1)
                        ).toUpperCase()}
                      </Typography>
                    )}
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight="bold" color="black">
                      {formatText(loginDetails?.userName)}
                      <Typography color="rgb(0,0,0,0.5)">
                        {formatText(selectedRole)}
                      </Typography>
                    </Typography>
                  </Box>
                </Box>
                <Divider />
                <List>
                  <ListItem sx={liStyle} onClick={handleOpenModal}>
                    <LockResetIcon sx={{ fontSize: "25px" }} />
                    <ListItemText primary="Reset Password" />
                  </ListItem>
                  <ListItem
                    sx={{ ...liStyle, textAlign: "left" }}
                    onClick={handleLogout}
                  >
                    <Lock />
                    <ListItemText primary="Log Out" />
                  </ListItem>
                </List>
              </Box>
            </Popover>
            {isTablet && (
              <IconButton
                onClick={() => setDrawerOpen(true)}
                sx={{
                  marginLeft: "10px",
                  color: "#29A9A2",
                  fontSize: "2rem",
                  ml: 2,
                }}
              >
                <MenuIcon sx={{ fontSize: "30px" }} />
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </Box>
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: "380px" } }}
      >
        <Box
          display="flex"
          alignItems="center"
          justifyContent={"center"}
          mt={2}
        >
          <Link to={"/"}>
            <img src={logo} alt="logo images" height={"50px"} />
          </Link>
          <Typography variant="h4" fontWeight={"bold"} component="div" ml={3}>
            Sport Climbing
          </Typography>
        </Box>
        <Box
          sx={{
            height: "1px",
            width: "100%",
            borderRadius: "20px",
            bgcolor: "rgb(0,0,0,0.7)",
            mt: 2,
          }}
        ></Box>
        <Box
          display="flex"
          flexDirection="column"
          gap={1}
          alignItems={"center"}
          p={2}
        >
          {navItems?.map(({ label, path }) => (
            <Button
              key={label}
              disableRipple
              onClick={() => handleLinkClick(path)}
              sx={{
                textTransform: "capitalize",
                fontSize: "16px",
                padding: "10px",
                color: getActiveLink(path) ? "black" : "inherit",
                fontWeight: getActiveLink(path) ? "bold" : "normal",
                borderBottom: getActiveLink(path)
                  ? "3px solid #29A9A2"
                  : "3px solid white",
                width: "80%",
                "&:hover": {
                  color: "#29A9A2",
                  borderBottom: "3px solid #29A9A2",
                  bgcolor: "transparent",
                },
              }}
            >
              {label}
            </Button>
          ))}
        </Box>
      </Drawer>

      <PasswordModal open={modalOpen} onClose={handleCloseModal} />
    </>
  );
};
