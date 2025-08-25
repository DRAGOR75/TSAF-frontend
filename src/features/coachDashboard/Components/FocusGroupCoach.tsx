/** @format */

import { Typography } from "@mui/material";
import { Box } from "@mui/system";
import user from "/assets/images/athlete.jpg";
import coach from "/assets/images/coach.png";
import centre from "/assets/images/centre.png";
import blood from "/assets/images/blood.png";
import { useEffect, useState } from "react";
import { AthleteDetails, formatText } from "../../dashboard/types";
import { useParams } from "react-router-dom";
import { getAthletePersonalDetailReq } from "../../coachDashboard/services/https";
import { useMonthlyFilterContext } from "../../hooks/UseMonthlyFilter";
const FocusGroup = () => {
  const [personalInfo, setPersonalInfo] = useState<any[]>([]);
  const { id } = useParams();
  const { setSelectedGroup } = useMonthlyFilterContext();
  const fetchPersonalDetails = async () => {
    try {
      if (id) {
        const personalDataList: AthleteDetails[] =
          await getAthletePersonalDetailReq(id);

        const athleteDataList = personalDataList?.map(
          (val: AthleteDetails) => ({
            realAge: val?.realAge,
            athleteName: formatText(`${val?.athleteName}`),
            competitionAge: val?.competitionAge,
            gender: val?.gender,
            coaches: formatText(
              val.coaches?.length ? val.coaches.join("/") : "-"
            ),
            dob: val?.dob,
            centre: formatText(val?.centre),
            group: val?.group,
            profileImg: val?.profileImg,
            bloodGroup: val?.bloodGroup,
            nationalCategory: val?.nationalCategory,
            ifscCategory: val?.ifscCategory,
          })
        );
        setSelectedGroup(athleteDataList[0]?.group);
        setPersonalInfo(athleteDataList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const infoData = [
    {
      imgSrc: coach,
      label: "Coach",
      bg: "#ECF2FF",
      value: personalInfo[0]?.coaches || "-",
    },
    {
      imgSrc: centre,
      bg: "#ECF8FF",
      label: "Centre",
      value: personalInfo[0]?.centre || "-",
    },
    {
      imgSrc: blood,
      bg: "#FFF3EC",
      label: "Blood Group",
      value: personalInfo[0]?.bloodGroup || "-",
    },
  ];

  const categoryData = [
    { label: "IFSC Category", value: personalInfo[0]?.ifscCategory || "-" },
    {
      label: "National Category",
      value: personalInfo[0]?.nationalCategory || "-",
    },
  ];
  useEffect(() => {
    fetchPersonalDetails();
  }, [id]);
  return (
    <>
      <Box
        display={"flex"}
        flexDirection={"column"}
        bgcolor={"white"}
        padding={2}
        width={"100%"}
        height={434}
        borderRadius={5}
        border={"1px solid rgba(0,0,0,0.1)"}
        boxShadow={"0px 0px 10px 1px rgba(0,0,0,0.1)"}
        overflow={"hidden"}
      >
        <Box display={"flex"} gap={2} width={"100%"}>
          <Box
            height={"200px"}
            width={"170px"}
            borderRadius={"15px"}
            overflow={"hidden"}
          >
            <img src={user} height={"100%"} width={"100%"} />
          </Box>
          <Box
            width={"70%"}
            display={"flex"}
            flexDirection={"column"}
            alignItems={"center"}
            justifyContent={"flex-start"}
            gap={"20px"}
          >
            <Box width={"100%"}>
              <Box
                display={"flex"}
                justifyContent={"flex-start"}
                alignItems={"center"}
                textAlign={"left"}
                width={"100%"}
              >
                <Typography variant="h6" fontWeight={600}>
                  {personalInfo[0]?.athleteName}
                </Typography>
                <Box
                  bgcolor={"#2DAA01"}
                  padding={1.3}
                  borderRadius={3}
                  marginLeft={"auto"}
                >
                  <Typography variant="body1" color={"white"} fontWeight={600}>
                    {formatText(personalInfo[0]?.group)}
                  </Typography>
                </Box>
              </Box>
              <Typography variant="h6" mt={1.8} color={"rgb(0,0,0,0.8)"}>
                DOB : {personalInfo[0]?.dob}
              </Typography>
              <Typography variant="h6" mt={1.8} color={"rgb(0,0,0,0.8)"}>
                Real Age
                <strong>| {personalInfo[0]?.realAge || "0"} Years</strong>
              </Typography>
              <Typography variant="h6" mt={1.8} color={"rgb(0,0,0,0.8)"}>
                Competiton Age
                <strong>
                  | {personalInfo[0]?.competitionAge || "0"} Years
                </strong>
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          width={"100%"}
          height={"100%"}
          flexDirection={"column"}
        >
          <Box
            display={"flex"}
            width={"100%"}
            gap={5}
            justifyContent={"center"}
            alignItems={"center"}
          >
            {categoryData.map((item) => (
              <>
                <Box
                  bgcolor={"#F8F8F8"}
                  width={"47%"}
                  px={2}
                  py={1}
                  borderRadius={3}
                >
                  <Typography
                    variant="body1"
                    color={"rgba(0, 0, 0, 0.5)"}
                    mb={1}
                    letterSpacing={1}
                  >
                    {item.label}
                  </Typography>
                  <Typography variant="h6" fontWeight={"bold"}>
                    {item.value}
                  </Typography>
                </Box>
              </>
            ))}
          </Box>
          <Box
            display={"flex"}
            width={"100%"}
            gap={5}
            mt={2}
            justifyContent={"center"}
            alignItems={"center"}
          >
            {infoData.map((item) => (
              <>
                <Box
                  p={1}
                  height={"100%"}
                  width={"30%"}
                  borderRadius={3}
                  bgcolor={item.bg}
                  display={"flex"}
                  justifyContent={"flex-start"}
                  alignItems={"center"}
                  gap={"9px"}
                >
                  <Box height={"28px"} width={"28px"} ml={0.5} mr={1}>
                    <img
                      src={item.imgSrc}
                      alt={item.label}
                      height={"100%"}
                      width={"100%"}
                    />
                  </Box>
                  <Box width={"60%"}>
                    <Typography variant="body1" fontSize={"16px"}>
                      {item.label}
                    </Typography>
                    <Typography
                      variant="body1"
                      style={{
                        whiteSpace: "normal",
                        overflowWrap: "break-word",
                      }}
                      color="rgba(0, 0, 0, 0.7)"
                    >
                      {item.value}
                    </Typography>
                  </Box>
                </Box>
              </>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default FocusGroup;
