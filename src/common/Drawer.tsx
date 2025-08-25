/** @format */

import React, { useEffect, useState } from "react";
import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import user from "/assets/images/user.jpg";
import { Avatar, Button, Divider, TextField } from "@mui/material";
import { useDebounce } from "./SearchDebounced";
import { useParams } from "react-router-dom";
import { stringAvatar } from "../utils";

interface SidepanelProps {
  open: boolean;
  toggleDrawer: () => void;
  athleteList: any[];
  handleGroupClick?: any;
  handleClick: (id: any) => void;
  selectedGroup?: string;
  title?: string;
}

const Sidepanel: React.FC<SidepanelProps> = ({
  open,
  toggleDrawer,
  athleteList,
  handleGroupClick,
  selectedGroup,
  handleClick,
  title,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchQuery = useDebounce(searchTerm, 500);
  const [activeAthlete, setActiveAthlete] = useState<number | null>(null);
  const { id } = useParams<{ id: any }>();
  const handleGroupButtonClick = (group: any) => {
    handleGroupClick(group);
  };
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const filteredAthletes = athleteList.filter(person =>
    person.athleteName
      .toLowerCase()
      .includes(debouncedSearchQuery.toLowerCase())
  );
  const handleCloseDrawer = () => {
    setSearchTerm("");
    toggleDrawer();
  };
  useEffect(() => {
    setActiveAthlete(id);
  }, [id]);
  return (
    <Box>
      <Drawer
        anchor="left"
        open={open}
        onClose={handleCloseDrawer}
        sx={{
          "& .MuiDrawer-paper": {
            position: "absolute",
            top: 0,
            left: 0,
            width: 530,
            height: "100%",
            maxHeight: "100%",
            boxShadow: "0px 0px 10px 1px rgba(0,0,0,0.1)",
          },
        }}
      >
        <Box
          role="presentation"
          onClick={handleCloseDrawer}
          onKeyDown={handleCloseDrawer}
          sx={{
            height: "100%",
            position: "relative",
            bgcolor: "white",
            padding: "10px",
          }}
        >
          <TextField
            variant="outlined"
            placeholder="Search Athletes..."
            value={searchTerm}
            onChange={handleSearchChange}
            fullWidth
            sx={{
              mb: 2,
              mt: 1,

              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "rgba(41, 169, 162, 0.5)",
                  borderRadius: "50px",
                  padding: "10px",
                },
                "& .MuiInputBase-input": {
                  padding: "12px 16px",
                },
                "&:hover fieldset": {
                  borderColor: "rgba(41, 169, 162, 0.7)",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "rgba(41, 169, 162, 1)",
                },
              },
            }}
            onClick={e => e.stopPropagation()}
            onKeyDown={e => e.stopPropagation()}
          />
          {!title ? (
            <Box display={"flex"} justifyContent={"flex-start"}>
              <Button
                sx={{
                  textTransform: "capitalize",
                  bgcolor: !selectedGroup ? "rgba(41, 169, 162, 1)" : "grey",
                  fontWeight: !selectedGroup ? "600" : "500",
                  color: "white",
                  padding: "10px 15px",
                  borderRadius: "50px",
                  ml: 1,
                }}
                onClick={() => handleGroupButtonClick("")}
              >
                All
              </Button>
              <Button
                sx={{
                  textTransform: "capitalize",
                  bgcolor:
                    selectedGroup === "academy"
                      ? "rgba(41, 169, 162, 1)"
                      : "grey",
                  fontWeight: selectedGroup === "academy" ? "600" : "500",
                  color: "white",
                  padding: "10px 15px",
                  borderRadius: "50px",
                  ml: 2,
                }}
                onClick={() => handleGroupButtonClick("academy")}
              >
                Academy
              </Button>

              <Button
                sx={{
                  textTransform: "capitalize",
                  fontWeight: selectedGroup === "grassroot" ? "600" : "500",
                  bgcolor:
                    selectedGroup === "grassroot"
                      ? "rgba(41, 169, 162, 1)"
                      : "grey",
                  color: "white",
                  padding: "10px 15px",
                  borderRadius: "50px",
                  ml: 2,
                }}
                onClick={() => handleGroupButtonClick("grassroot")}
              >
                Grassroot
              </Button>
              <Button
                sx={{
                  textTransform: "capitalize",
                  bgcolor:
                    selectedGroup === "focus-group"
                      ? "rgba(41, 169, 162, 1)"
                      : "grey",
                  color: "white",
                  fontWeight: selectedGroup === "focus-group" ? "600" : "500",
                  padding: "10px 15px",
                  borderRadius: "50px",
                  ml: 2,
                }}
                onClick={() => handleGroupButtonClick("focus-group")}
              >
                Focus-group
              </Button>
            </Box>
          ) : (
            <Box>
              <Button
                disableRipple
                sx={{
                  textTransform: "capitalize",
                  fontWeight: "600",
                  bgcolor: "rgba(41, 169, 162, 1)",
                  color: "white",
                  padding: "10px 15px",
                  borderRadius: "50px",
                }}
                onClick={e => e.stopPropagation()}
                onKeyDown={e => e.stopPropagation()}
              >
                {title}
              </Button>
            </Box>
          )}

          <Divider
            flexItem
            orientation="horizontal"
            sx={{
              height: "2px",
              mb: "10px",
              mt: "10px",
              bgcolor: "rgb(0,0,0,0.2)",
            }}
          />
          {filteredAthletes.map((person: any) => (
            <React.Fragment key={person.id}>
              <Box
                display={"flex"}
                alignItems={"center"}
                gap={2}
                borderRadius={"10px"}
                padding={1}
                onClick={() => {
                  setActiveAthlete(person.id);
                  handleClick(person.id);
                }}
                sx={{ cursor: "pointer" }}
                bgcolor={
                  activeAthlete === person.id
                    ? "rgba(41, 169, 162, 1)"
                    : "transparent"
                }
              >
                <Box
                  height={"50px"}
                  width={"50px"}
                  borderRadius={"50%"}
                  overflow={"hidden"}
                >
                  {person?.profileImg ? (
                    <Avatar
                      src={person.profileImg || user}
                      sx={{
                        height: "100%",
                        width: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <Avatar
                      {...stringAvatar(person.athleteName)}
                      sx={{
                        height: "100%",
                        width: "100%",
                        objectFit: "cover",
                      }}
                    />
                  )}
                </Box>
                <Typography variant="body1">{person.athleteName}</Typography>
              </Box>
              <Divider
                orientation="horizontal"
                sx={{ height: "2px", mt: "5px", mx: "10PX" }}
              />
            </React.Fragment>
          ))}
        </Box>
      </Drawer>
    </Box>
  );
};

export default Sidepanel;
