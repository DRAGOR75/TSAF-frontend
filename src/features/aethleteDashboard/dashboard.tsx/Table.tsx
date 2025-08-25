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
  Box,
  FormControl,
  MenuItem,
  Select,
} from "@mui/material";
import {
  getMonthlyCompetitionReq,
  getWeeklyCompetitionReq,
} from "../services/http";
import { useEffect, useState } from "react";
import { AthleteDetails, formatText } from "../../dashboard/types";
import { useParams } from "react-router-dom";
import { useAthleteContext } from "../hooks/AthleteContext";
import { formatDate } from "../../../utils";
import {
  selectStyle,
  menuProps,
  menuStyle,
  menuText,
} from "../../../common/Style";
import { getyearAndMonthFilterFromMonthlyComp } from "../../dashboard/centreOverview/service/https";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { getgrassRootMonthAndYearFilterReq } from "../../dashboard/grassroot/service/http";

const AthleteTable = () => {
  const cellStyle = { fontSize: "16px" };
  const [topAthleteData, setTopAthleteData] = useState<any>([]);
  const [isSelectedYear, setIsSelectedYear] = useState(
    new Date().getFullYear()
  );
  const [monthlyYearArr, setMonthlyYearArr] = useState<any[]>([]);
  const [weeklyYearArr, setWeeklyYearArr] = useState<any[]>([]);
  const { personalInfo } = useAthleteContext();
  const { id } = useParams();
  const fetchMonthlyYears = async () => {
    try {
      const res = await getyearAndMonthFilterFromMonthlyComp();
      setMonthlyYearArr(res?.years.sort((a: any, b: any) => b - a));
    } catch (error) {
      console.log(error);
    }
  };

  const fetchWeeklyYears = async () => {
    try {
      const res = await getgrassRootMonthAndYearFilterReq();
      setWeeklyYearArr(res?.years.sort((a: any, b: any) => b - a));
    } catch (error) {
      console.log(error);
    }
  };
  const fetchAthleteDataList = async () => {
    try {
      if (id) {
        const grassRootList: any = await getWeeklyCompetitionReq(id, {
          year: isSelectedYear,
        });

        const TopAthleteDataList = await grassRootList
          ?.map((val: AthleteDetails) => ({
            athleteName: formatText(`${val?.athleteName}`),
            gender: formatText(val?.gender),
            dob: formatText(val?.dateOfBirth),
            raCa: `${val.realAge} / ${val.competitionAge}`,
            ifscCategory: formatText(val?.ifscCategory),
            nationalCategory: formatText(val?.nationalCategory),
            weeklyPoints: val?.points,
            competitionDate: formatDate(val?.date),
            coachNames: formatText(
              val.coaches?.length ? val.coaches.join("/") : "-"
            ),
            centre: formatText(val?.centre),
          }))
          .sort(
            (a: { competitionDate: any }, b: { competitionDate: any }) =>
              new Date(a.competitionDate).getTime() -
              new Date(b.competitionDate).getTime()
          );

        setTopAthleteData(TopAthleteDataList);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const fetchAthleteMonthDataList = async () => {
    try {
      if (id) {
        const grassRootList: any = await getMonthlyCompetitionReq(id, {
          year: isSelectedYear,
        });

        const TopAthleteDataList = await grassRootList?.map(
          (val: AthleteDetails) => ({
            id: val?.id,
            ifscCategory: formatText(val?.ifscCategory),
            nationalCategory: formatText(val?.nationalCategory),
            bouldering: val?.bouldering || 0,
            speedTime: val?.speedTime || 0,
            leadTime: val?.leadTime || 0,
            leadHold: val?.leadHold || 0,
            coachNames: formatText(
              val.coaches?.length ? val.coaches.join("/") : "-"
            ),
            centre: formatText(val?.centre),
          })
        );

        setTopAthleteData(TopAthleteDataList);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        if (personalInfo.length > 0) {
          const group = personalInfo[0]?.group;

          if (group === "academy") {
            await fetchAthleteMonthDataList();
          } else {
            await fetchAthleteDataList();
          }
        }
      } catch (error) {
        console.log(error);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id, personalInfo, isSelectedYear]);
  useEffect(() => {
    fetchMonthlyYears();
    fetchWeeklyYears();
  }, []);

  return (
    <Box>
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: "20px",
        }}
      >
        <Box
          display={"flex"}
          justifyContent={"left"}
          alignItems={"center"}
          bgcolor="rgba(223, 239, 255, 1)"
          height={"6.821vh"}
        >
          <Typography fontSize={"20px"} fontWeight={600} ml={2}>
            {personalInfo[0]?.group === "academy" ? "Monthly" : "Weekly"}{" "}
            Competition
          </Typography>
          <FormControl sx={{ color: "white", background: "transparent" }}>
            <Select
              value={isSelectedYear}
              onChange={(e: any) => setIsSelectedYear(e.target.value)}
              displayEmpty
              sx={{
                ...selectStyle,
                color: "black",
                backgroundColor: "transparent",
                "& .MuiSelect-icon": { color: "black", fontSize: "30px" },
                "&:hover": { backgroundColor: "transparent" },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={menuProps}
            >
              {(topAthleteData?.group === "academy"
                ? monthlyYearArr
                : weeklyYearArr
              )?.map(item => (
                <MenuItem key={item} value={item} sx={menuStyle}>
                  <Typography sx={{ ...menuText, fontSize: "20px" }}>
                    {item}
                  </Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
        <Box
          sx={{
            height: "425px",
            overflow: "scroll",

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
          <Table stickyHeader>
            <TableHead
              sx={{
                height: "6vh",
                position: "sticky",
                top: "0",
                zIndex: "5",
              }}
            >
              <TableRow>
                <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                  Sr.no
                </TableCell>
                <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                  IFSC
                </TableCell>
                <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                  National
                </TableCell>
                {personalInfo[0]?.group === "academy" ? (
                  <>
                    <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                      Bouldering
                    </TableCell>
                    <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                      Lead Time
                    </TableCell>
                    <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                      Lead Hold
                    </TableCell>
                    <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                      Speed Time
                    </TableCell>
                  </>
                ) : (
                  <>
                    <TableCell
                      sx={{ ...cellStyle, fontWeight: "bold", width: "20%" }}
                    >
                      Week
                    </TableCell>
                    <TableCell
                      sx={{ ...cellStyle, fontWeight: "bold", width: "20%" }}
                    >
                      Weekly Points
                    </TableCell>
                  </>
                )}
                <TableCell
                  sx={{
                    ...cellStyle,
                    fontWeight: "bold",

                    flexWrap: "wrap",
                  }}
                >
                  Instructor
                </TableCell>
                <TableCell sx={{ ...cellStyle, fontWeight: "bold" }}>
                  Centre
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {topAthleteData.map((row: any, index: number) => (
                <TableRow
                  key={row.no}
                  sx={{
                    backgroundColor: index % 2 === 0 ? "white" : "#F5F9FF",
                  }}
                >
                  <TableCell sx={cellStyle}>{index + 1}</TableCell>

                  <TableCell sx={cellStyle}>{row.ifscCategory}</TableCell>
                  <TableCell sx={cellStyle}>{row.nationalCategory}</TableCell>
                  {personalInfo[0]?.group === "academy" ? (
                    <>
                      <TableCell sx={cellStyle}>{row.bouldering}</TableCell>
                      <TableCell sx={cellStyle}>{row.leadTime}</TableCell>
                      <TableCell sx={cellStyle}>{row.leadHold}</TableCell>
                      <TableCell sx={cellStyle}>{row.speedTime}</TableCell>
                    </>
                  ) : (
                    <>
                      <TableCell sx={cellStyle}>
                        {row.competitionDate}
                      </TableCell>
                      <TableCell sx={cellStyle}>{row.weeklyPoints}</TableCell>
                    </>
                  )}
                  <TableCell sx={cellStyle}>{row.coachNames}</TableCell>
                  <TableCell sx={cellStyle}>{row.centre}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </TableContainer>
    </Box>
  );
};

export default AthleteTable;
