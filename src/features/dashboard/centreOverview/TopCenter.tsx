/** @format */

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Paper,
  Box,
  Typography,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Key, useEffect, useState } from "react";
import { formatText } from "../types";
import { getLeagueYearReq, getTopTenCenterReq } from "./service/https";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
const TopCenter = () => {
  const cellStyle = { fontSize: "16px" };
  const [topCenterData, setTopCenterData] = useState<any>([]);
  const [isSelectedYear, setIsSelectedYear] = useState<any>(
    new Date().getFullYear()
  );
  const [leagueYearList, setLeagueYearList] = useState<any>([]);
  const fetchTopTenCenterDataList = async () => {
    try {
      const topCenterList: any = await getTopTenCenterReq({
        year: isSelectedYear,
      });

      const TopCenterDataList = await topCenterList?.map((val: any) => ({
        // id: val?.id,
        centreName: formatText(val?.centreName),
        totalAthletes: <strong>{formatText(val?.totalAthletes)}</strong>,
        totalMedals: <strong>{formatText(val?.totalMedals)}</strong>,
        bouldering: val?.bouldering || 0,
        speedTime: val?.speedTime || 0,
        leadHold: val?.leadHold || 0,
        boulderingAthlete: formatText(val?.boulderingAthlete) || "-",
        speedTimeAthlete: formatText(val?.speedTimeAthlete) || "-",
        leadHoldAthlete: formatText(val?.leadHoldAthlete) || "-",
      }));

      setTopCenterData(TopCenterDataList);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    const fetchLeagueYearList = async () => {
      try {
        const leagueYearList: { years: number[] } = await getLeagueYearReq();
        setLeagueYearList(leagueYearList.years.sort((a: any, b: any) => b - a));
        setIsSelectedYear(
          leagueYearList.years.sort((a: any, b: any) => b - a)[0]
        );
      } catch (error) {
        console.log(error);
      }
    };
    fetchLeagueYearList();
  }, []);
  useEffect(() => {
    fetchTopTenCenterDataList();
  }, [isSelectedYear]);
  return (
    <Box>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
        sx={{
          ...selectStyle,
          color: "black",
          borderRadius: "0px",
          padding: "0px 15px",
          backgroundColor: "white",
          border: "none",
          fontSize: "2px",
          margin: "0px !important",
          marginTop: "6.4px",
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
      >
        <Typography variant="h5" fontWeight={600}>
          Top Performing Centres
        </Typography>
        <FormControl
          sx={{
            mt: 0.8,
            color: "white",
            border: "none",
          }}
        >
          <Select
            displayEmpty
            value={String(isSelectedYear)}
            onChange={e => {
              setIsSelectedYear(e.target.value);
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
            {leagueYearList.map(
              (val: string | number | any, index: Key | any) => (
                <MenuItem key={index} value={Number(val)} sx={menuStyle}>
                  <Typography sx={menuText}>{String(val)}</Typography>
                </MenuItem>
              )
            )}
          </Select>
        </FormControl>
      </Box>

      <Box>
        <TableContainer
          component={Paper}
          sx={{
            borderRadius: "20px",
            border: "1px solid rgb(0, 0, 0, 0.1)",
            height: "445px",
            overflowY: "scroll",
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
              sx={{
                height: "8vh",
                position: "sticky",
                top: "0",
                zIndex: "5",
              }}
            >
              <TableRow
                sx={{ bgcolor: "rgba(223, 239, 255, 1)", width: "100%" }}
              >
                <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                  Sr.no
                </TableCell>

                <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                  Center Name
                </TableCell>
                <TableCell
                  sx={{ ...cellStyle, fontWeight: "bold", textAlign: "center" }}
                >
                  No of Students
                </TableCell>
                <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                  Bouldering
                </TableCell>
                <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                  Speed-Time
                </TableCell>

                <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                  Lead Hold
                </TableCell>

                <TableCell
                  sx={{ ...cellStyle, fontWeight: "bold", textAlign: "center" }}
                >
                  Total Medals
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {topCenterData?.map((row: any, index: number) => (
                <TableRow
                  key={index}
                  sx={{
                    backgroundColor: index % 2 === 0 ? "white" : "#F5F9FF",
                  }}
                >
                  <TableCell sx={cellStyle}>{index + 1}</TableCell>
                  <TableCell sx={{ ...cellStyle }}>{row.centreName}</TableCell>
                  <TableCell sx={{ ...cellStyle, textAlign: "center" }}>
                    {row.totalAthletes}
                  </TableCell>
                  <TableCell sx={cellStyle}>
                    {row.bouldering}
                    <br />
                    <Typography
                      variant="subtitle1"
                      sx={{
                        ...cellStyle,
                        fontSize: "14px",
                        color: "rgb(0,0,0,0.6)",
                      }}
                    >
                      {row.boulderingAthlete}
                    </Typography>
                  </TableCell>
                  <TableCell sx={cellStyle}>
                    {row.speedTime}
                    <br />
                    <Typography
                      variant="subtitle1"
                      sx={{
                        ...cellStyle,
                        fontSize: "14px",
                        color: "rgb(0,0,0,0.6)",
                      }}
                    >
                      {row.speedTimeAthlete}
                    </Typography>
                  </TableCell>
                  <TableCell sx={cellStyle}>
                    {row.leadHold}
                    <br />
                    <Typography
                      variant="subtitle1"
                      sx={{
                        ...cellStyle,
                        fontSize: "14px",
                        color: "rgb(0,0,0,0.6)",
                      }}
                    >
                      {row.leadHoldAthlete}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ ...cellStyle, textAlign: "center" }}>
                    {row.totalMedals}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};

export default TopCenter;
