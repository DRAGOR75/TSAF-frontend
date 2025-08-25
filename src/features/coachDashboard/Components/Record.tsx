/** @format */

import { Box, MenuItem, Select, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { AthleteDetails, formatText } from "../../dashboard/types";
import { getAthleteLeaguesReq } from "../services/https";
import { useParams } from "react-router-dom";
import {
  menuProps,
  menuStyle,
  menuText,
  selectStyle,
} from "../../../common/Style";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import bronze from "/assets/images/bronze.png";
import silver from "/assets/images/silver.png";
import gold from "/assets/images/gold.png";
interface RecordProps {
  height?: string;
  currentYear: string;
  onchangeYear: (event: Event) => void;
  years: any[];
}

const Record = ({ currentYear, onchangeYear, years, height }: RecordProps) => {
  const [climbingData, setClimbingData] = useState<any[]>([]);
  const { id } = useParams();

  const fetchRecords = async () => {
    try {
      if (id && currentYear) {
        const personalDataList: AthleteDetails[] = await getAthleteLeaguesReq(
          id,
          { year: currentYear }
        );

        const recordList = personalDataList
          ?.map((val: AthleteDetails) => ({
            league: val?.league,
            isWining: val?.isWining,
            year: val?.year,
            totalGold: val?.totalGold,
            totalSilver: val?.totalSilver,
            totalBronze: val?.totalBronze,
          }))
          .filter(
            (val: any) =>
              Number(val?.totalGold) !== 0 ||
              Number(val?.totalBronze) !== 0 ||
              Number(val?.totalSilver) !== 0
          );
        setClimbingData(recordList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [currentYear, id]);

  const foundSomeMedal =
    climbingData
      .flatMap(val => [
        Number(val.totalBronze),
        Number(val.totalSilver),
        Number(val.totalGold),
      ])
      .filter(val => val !== 0).length !== 0;
  return (
    <>
      <Box
        sx={{
          bgcolor: "white",
          borderRadius: 5,
          height: height,
          minHeight: "162px",
          width: "100%",
          border: "1px solid rgba(0, 0, 0, 0.1)",
          boxShadow: "0px 0px 10px 1px rgba(0, 0, 0, 0.1)",
          padding: "15px",
          overflowY: foundSomeMedal ? "auto" : "hidden",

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
        <Box
          position="sticky"
          display="flex"
          justifyContent="space-between"
          width={"100%"}
        >
          <Typography
            variant="h5"
            width={"100%"}
            mb={3}
            fontWeight={600}
            mt={1}
            flex={{ xs: "1 1 100%", sm: "1 1 auto" }}
          >
            Competition Record
          </Typography>
          <Select
            value={currentYear}
            onChange={e => {
              onchangeYear(e as any);
            }}
            displayEmpty
            sx={{
              ...selectStyle,
              minWidth: 100,
              m: 0,
              color: "black",
              backgroundColor: "white",
              border: "none",
              "& .MuiSelect-icon": {
                color: "black",
                fontSize: "30px",
              },
              "&:hover": {
                backgroundColor: "white",
              },
            }}
            IconComponent={KeyboardArrowDownIcon}
            MenuProps={menuProps}
          >
            {years?.map(item => (
              <MenuItem key={item} value={item} sx={menuStyle}>
                <Typography
                  sx={{
                    ...menuText,
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item}
                </Typography>
              </MenuItem>
            ))}
          </Select>
        </Box>
        <>
          {foundSomeMedal ? (
            climbingData?.map((item, index) => (
              <Box
                key={index}
                height="90px"
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                bgcolor={
                  item.isWining
                    ? "rgba(208, 255, 192, 1)"
                    : "rgba(249, 249, 249, 1)"
                }
                borderRadius="20px"
                padding="15px"
                position="relative"
                mb={2}
                sx={{ width: "100%", maxWidth: "100%", overflow: "hidden" }}
              >
                <Typography variant="h5">{index + 1}</Typography>
                <Typography
                  variant="h6"
                  fontSize="18px"
                  width="60%"
                  flexWrap="wrap"
                  sx={{ overflowWrap: "break-word" }}
                >
                  {formatText(item.league)}
                </Typography>
                <Box display="flex">
                  {Number(item?.totalGold) > 0 && (
                    <Box>
                      <Box
                        component="img"
                        src={gold}
                        alt={item.label}
                        height="25px"
                        width="25px"
                        mr={0.5}
                      />
                    </Box>
                  )}
                  {Number(item?.totalSilver) > 0 && (
                    <Box>
                      <Box
                        component="img"
                        src={silver}
                        alt={item.label}
                        height="25px"
                        width="25px"
                        mr={0.5}
                      />
                    </Box>
                  )}
                  {Number(item?.totalBronze) > 0 && (
                    <Box>
                      <Box
                        component="img"
                        src={bronze}
                        alt={item.label}
                        height="25px"
                        width="25px"
                        mr={0.5}
                      />
                    </Box>
                  )}
                </Box>
              </Box>
            ))
          ) : (
            <Box
              display={"flex"}
              height={"100%"}
              width={"100%"}
              justifyContent={"center"}
              alignItems={"start"}
            >
              <Typography mt={10}>No records yet.</Typography>
            </Box>
          )}
        </>
      </Box>
    </>
  );
};

export default Record;
