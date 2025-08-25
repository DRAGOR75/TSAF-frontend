/** @format */

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Paper,
  Typography,
  Avatar,
  Box,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { getTopAthleteReq } from "./services/http";
import { AthleteDetails, formatText } from "../types";
import { useEffect, useState } from "react";
import { getAwardsYearsReq } from "../../aethleteDashboard/services/http";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
import { stringAvatar } from "../../../utils";
interface Props {
  group?: string;
}
const Athlete = ({ group }: Props) => {
  const cellStyle = { fontSize: "16px" };
  const [topAthleteData, setTopAthleteData] = useState<any>([]);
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
  const fetchTopAthleteDataList = async () => {
    try {
      if (currentYear && leagueYears) {
        const grassRootList: any = await getTopAthleteReq({
          year: currentYear,
          group,
        });

        const TopAthleteDataList = await grassRootList?.map(
          (val: AthleteDetails) => ({
            id: val?.id,
            slNo: val?.slNo,
            athleteName: formatText(val?.athleteName),
            dob: formatText(val?.dob),
            gender: formatText(val?.gender),
            raCa: `${val.realAge} / ${val.competitionAge}`,
            coachNames: formatText(
              val.coachNames?.length ? val.coachNames.join("/") : "-"
            ),
            nationalCategory: formatText(val?.nationalCategory),
            ifscCategory: formatText(val?.ifscCategory),
            centre: formatText(val?.centre),
            totalMedals: <strong>{val?.totalMedals}</strong>,
          })
        );

        setTopAthleteData(TopAthleteDataList);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchAwardsYear();
  }, []);
  useEffect(() => {
    fetchTopAthleteDataList();
  }, [currentYear, leagueYears, group]);

  return (
    <Box>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Typography variant="h5" fontWeight={600}>
          Top Athlete&nbsp;
          <span
            style={{
              fontSize: "1.4rem",
              fontWeight: "400",
              color: "rgba(0,0,0,0.6)",
            }}
          >
            ({formatText(group)})
          </span>
        </Typography>
        <FormControl
          sx={{
            mt: 0.8,
            minWidth: 110,
            color: "white",
            border: "none",
          }}
        >
          <Select
            displayEmpty
            value={String(currentYear)}
            onChange={(e) => {
              setCurrentYear(e.target?.value);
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
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: "20px",
          border: "1px solid rgb(0, 0, 0, 0.1)",
          minHeight: "445px",
          maxHeight: "440px",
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
        <Table sx={{ height: "50px" }}>
          <TableHead
            sx={{ height: "8vh", position: "sticky", top: "0", zIndex: "5" }}
          >
            <TableRow sx={{ bgcolor: "rgba(223, 239, 255, 1)" }}>
              <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                Sr.no
              </TableCell>
              <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                Sl no
              </TableCell>
              <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}></TableCell>
              <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                Name
                <br />
                <Typography
                  variant="subtitle2"
                  sx={{
                    ...cellStyle,
                    fontSize: "14px",
                    color: "rgb(0,0,0,0.5)",
                  }}
                >
                  Gender
                </Typography>
              </TableCell>
              <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                DOB
              </TableCell>
              <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                RA/CA
              </TableCell>
              <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                IFSC
              </TableCell>
              <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                National
              </TableCell>
              <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                Coach
              </TableCell>
              <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                Centre
              </TableCell>
              <TableCell
                sx={{ ...cellStyle, fontWeight: "bold", textAlign: "center" }}
              >
                Total Medals
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {topAthleteData.map((row: AthleteDetails, index: number) => (
              <TableRow
                key={index}
                sx={{
                  backgroundColor: index % 2 === 0 ? "white" : "#F5F9FF",
                }}
              >
                <TableCell sx={cellStyle}>{index + 1}</TableCell>
                <TableCell sx={cellStyle}>{row?.slNo}</TableCell>
                <TableCell sx={cellStyle}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    {row?.profileImg ? (
                      <Avatar
                        src={row.profileImg}
                        sx={{ marginRight: "8px" }}
                      />
                    ) : (
                      <Avatar
                        {...stringAvatar(row.athleteName)}
                        sx={{ marginRight: "8px" }}
                      />
                    )}
                  </Box>
                </TableCell>
                <TableCell sx={{ ...cellStyle, fontWeight: "550" }}>
                  {row.athleteName}
                  <br />
                  <Typography
                    variant="subtitle1"
                    sx={{
                      ...cellStyle,
                      fontSize: "14px",
                      color: "rgb(0,0,0,0.6)",
                    }}
                  >
                    {row.gender}
                  </Typography>
                </TableCell>
                <TableCell sx={cellStyle}>{row.dob}</TableCell>
                <TableCell sx={cellStyle}>{row.raCa}</TableCell>
                <TableCell sx={cellStyle}>{row.ifscCategory}</TableCell>
                <TableCell sx={cellStyle}>{row.nationalCategory}</TableCell>
                <TableCell sx={cellStyle}>{row.coachNames}</TableCell>
                <TableCell sx={cellStyle}>{row.centre}</TableCell>
                <TableCell sx={{ ...cellStyle, textAlign: "center" }}>
                  {row.totalMedals}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Athlete;
