import { Avatar, Typography, useMediaQuery } from "@mui/material";
import { Box } from "@mui/system";
import coach from "/assets/images/coach.png";
import centre from "/assets/images/centre.png";
import blood from "/assets/images/blood.png";
import { useEffect } from "react";
import { AthleteDetails, formatText } from "../../dashboard/types";
import { useParams } from "react-router-dom";
import { getAthletePersonalDetailReq } from "../../coachDashboard/services/https";
import { useMonthlyFilterContext } from "../../hooks/UseMonthlyFilter";
import { useAthleteContext } from "../hooks/AthleteContext";
import { stringAvatar } from "../../../utils";
import { useTheme } from "@mui/material/styles";
const FocusGroup = () => {
  const { personalInfo, setPersonalInfo }: any = useAthleteContext();
  const { id } = useParams();
  const { setSelectedGroup } = useMonthlyFilterContext();
  const theme = useTheme();

  // Responsive breakpoints
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
  const isLaptop = useMediaQuery(theme.breakpoints.between("md", "lg"));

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
              val.coaches?.length ? val.coaches.join(" / ") : "-"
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

  // Function to get responsive values based on screen size
  const getResponsiveValue = (
    mobilVal: string | number | any,
    tabletVal: string | number | any,
    laptopVal: string | number | any,
    desktopVal: string | number | any
  ) => {
    if (isMobile) return mobilVal;
    if (isTablet) return tabletVal;
    if (isLaptop) return laptopVal;
    return desktopVal;
  };

  return (
    <>
      <Box
        display="flex"
        flexDirection="column"
        bgcolor="white"
        padding={getResponsiveValue(1, 1.5, 2, 2)}
        width="100%"
        height={"100%"}
        minHeight={"454px"}
        borderRadius={getResponsiveValue(3, 4, 5, 5)}
        border="0.063rem solid rgba(0,0,0,0.1)"
        boxShadow="0 0 0.625rem 0.063rem rgba(0,0,0,0.1)"
        overflow="hidden"
      >
        <Box
          display="flex"
          flexDirection={isMobile ? "column" : "row"}
          alignItems={isMobile ? "center" : "flex-start"}
          gap={getResponsiveValue(1, 1.5, 2, 2)}
          width="100%"
        >
          <Box
            height={getResponsiveValue(
              "9.375rem",
              "11.25rem",
              "12.5rem",
              "12.5rem"
            )} // 150px, 180px, 200px
            width={getResponsiveValue(
              "9.375rem",
              "10.625rem",
              "10.625rem",
              "10.625rem"
            )} // 150px, 170px
            borderRadius="0.938rem" // 15px
            overflow="hidden"
            mb={isMobile ? 2 : 0}
          >
            {personalInfo[0]?.profileImg ? (
              <img
                src={personalInfo[0]?.profileImg}
                style={{
                  width: "100%",
                  height: "100%",
                  transition: "transform 0.3s ease",
                  objectFit: "cover",
                }}
                alt={personalInfo[0]?.athleteName || "Athlete"}
              />
            ) : (
              <Avatar
                {...stringAvatar(personalInfo[0]?.athleteName)}
                sx={{
                  width: "100%",
                  height: "100%",
                  transition: "transform 0.3s ease",
                  borderRadius: "0",
                  fontSize: getResponsiveValue("3rem", "4rem", "5rem", "5rem"),
                  fontWeight: "600",
                }}
              />
            )}
          </Box>
          <Box
            width={isMobile ? "100%" : isTablet ? "75%" : "70%"}
            display="flex"
            flexDirection="column"
            alignItems={isMobile ? "center" : "flex-start"}
            justifyContent="flex-start"
            gap={getResponsiveValue("0.625rem", "1rem", "1.25rem", "1.25rem")} // 10px, 16px, 20px
          >
            <Box width="100%">
              <Box
                display="flex"
                flexDirection={isMobile ? "column" : "row"}
                justifyContent={isMobile ? "center" : "flex-start"}
                alignItems={isMobile ? "center" : "center"}
                textAlign={isMobile ? "center" : "left"}
                width="100%"
                gap={isMobile ? 1 : 0}
              >
                <Typography
                  variant={
                    getResponsiveValue("subtitle1", "h6", "h6", "h6") as any
                  }
                  fontWeight={600}
                  fontSize={getResponsiveValue(
                    "1rem",
                    "1.125rem",
                    "1.25rem",
                    "1.25rem"
                  )} // 16px, 18px, 20px
                >
                  {personalInfo[0]?.athleteName}
                </Typography>
                <Box
                  bgcolor="#2DAA01"
                  padding={getResponsiveValue(
                    "0.5rem",
                    "0.75rem",
                    "0.813rem",
                    "0.813rem"
                  )} // 8px, 12px, 13px
                  borderRadius="0.75rem" // 3px
                  marginLeft={isMobile ? "0" : "auto"}
                  mt={isMobile ? 1 : 0}
                >
                  <Typography
                    variant={
                      getResponsiveValue(
                        "body2",
                        "body2",
                        "body1",
                        "body1"
                      ) as any
                    }
                    color="white"
                    fontWeight={600}
                    fontSize={getResponsiveValue(
                      "0.75rem",
                      "0.813rem",
                      "1rem",
                      "1rem"
                    )} // 12px, 13px, 16px
                  >
                    {formatText(personalInfo[0]?.group)}
                  </Typography>
                </Box>
              </Box>
              <Typography
                variant={getResponsiveValue("body1", "h6", "h6", "h6")}
                mt={getResponsiveValue(1, 1.5, 1.8, 1.8)}
                color="rgb(0,0,0,0.8)"
                textAlign={isMobile ? "center" : "left"}
                fontSize={getResponsiveValue(
                  "0.875rem",
                  "1rem",
                  "1.125rem",
                  "1.125rem"
                )} // 14px, 16px, 18px
              >
                DOB : {personalInfo[0]?.dob}
              </Typography>
              <Typography
                variant={getResponsiveValue("body1", "h6", "h6", "h6")}
                mt={getResponsiveValue(1, 1.5, 1.8, 1.8)}
                color="rgb(0,0,0,0.8)"
                textAlign={isMobile ? "center" : "left"}
                fontSize={getResponsiveValue(
                  "0.875rem",
                  "1rem",
                  "1.125rem",
                  "1.125rem"
                )} // 14px, 16px, 18px
              >
                Real Age
                <strong>| {personalInfo[0]?.realAge || "0"} Years</strong>
              </Typography>
              <Typography
                variant={getResponsiveValue("body1", "h6", "h6", "h6")}
                mt={getResponsiveValue(1, 1.5, 1.8, 1.8)}
                color="rgb(0,0,0,0.8)"
                textAlign={isMobile ? "center" : "left"}
                fontSize={getResponsiveValue(
                  "0.875rem",
                  "1rem",
                  "1.125rem",
                  "1.125rem"
                )} // 14px, 16px, 18px
              >
                Competiton Age
                <strong>
                  | {personalInfo[0]?.competitionAge || "0"} Years
                </strong>
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          width="100%"
          height="100%"
          flexDirection="column"
          mt={getResponsiveValue(2, 2.5, 3, 3)}
        >
          <Box
            display="flex"
            width="100%"
            gap={getResponsiveValue(2, 3, 4, 5)}
            flexDirection={isMobile ? "column" : "row"}
            justifyContent="center"
            alignItems="center"
          >
            {categoryData.map((item, index) => (
              <Box
                key={index}
                bgcolor="#F8F8F8"
                width={isMobile ? "100%" : isTablet ? "48%" : "47%"}
                px={getResponsiveValue(1.5, 1.75, 2, 2)}
                py={getResponsiveValue(0.8, 0.9, 1, 1)}
                borderRadius="0.75rem" // 3px
              >
                <Typography
                  variant={getResponsiveValue(
                    "body2",
                    "body2",
                    "body1",
                    "body1"
                  )}
                  color="rgba(0, 0, 0, 0.5)"
                  mb={getResponsiveValue(0.5, 0.75, 1, 1)}
                  letterSpacing="0.063rem" // 1px
                  fontSize={getResponsiveValue(
                    "0.75rem",
                    "0.813rem",
                    "0.875rem",
                    "1rem"
                  )} // 12px, 13px, 14px, 16px
                >
                  {item.label}
                </Typography>
                <Typography
                  variant={getResponsiveValue(
                    "subtitle1",
                    "subtitle1",
                    "h6",
                    "h6"
                  )}
                  fontWeight="bold"
                  fontSize={getResponsiveValue(
                    "0.875rem",
                    "1rem",
                    "1.125rem",
                    "1.25rem"
                  )} // 14px, 16px, 18px, 20px
                >
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Box>
          <Box
            display="flex"
            width="100%"
            mt={getResponsiveValue(1.5, 1.75, 2, 2)}
            flexDirection={isMobile || isTablet ? "column" : "row"}
            justifyContent="space-between"
            alignItems="center"
          >
            {infoData.map((item, index) => (
              <Box
                key={index}
                p={getResponsiveValue(0.8, 0.9, 1, 1)}
                height="100%"
                width={isMobile || isTablet ? "100%" : isLaptop ? "31%" : "30%"}
                borderRadius="0.75rem" // 3px
                bgcolor={item.bg}
                display="flex"
                justifyContent="flex-start"
                alignItems="center"
                mb={isMobile || isTablet ? 1 : 0}
              >
                <Box
                  height={getResponsiveValue(
                    "1.5rem",
                    "1.625rem",
                    "1.75rem",
                    "1.75rem"
                  )} // 24px, 26px, 28px
                  width={getResponsiveValue(
                    "1.5rem",
                    "1.625rem",
                    "1.75rem",
                    "1.75rem"
                  )} // 24px, 26px, 28px
                  ml="0.313rem" // 5px
                  mr="0.625rem" // 10px
                >
                  <img
                    src={item.imgSrc}
                    alt={item.label}
                    height="100%"
                    width="100%"
                  />
                </Box>
                <Box width={isMobile ? "80%" : isTablet ? "70%" : "60%"}>
                  <Typography
                    variant={getResponsiveValue(
                      "body2",
                      "body2",
                      "body1",
                      "body1"
                    )}
                    fontSize={getResponsiveValue(
                      "0.875rem",
                      "0.938rem",
                      "1rem",
                      "1rem"
                    )} // 14px, 15px, 16px
                  >
                    {item.label}
                  </Typography>
                  <Typography
                    variant="body2"
                    fontSize={getResponsiveValue(
                      "0.75rem",
                      "0.813rem",
                      "0.875rem",
                      "0.875rem"
                    )} // 12px, 13px, 14px
                    style={{
                      wordWrap: "break-word",
                    }}
                    color="rgba(0, 0, 0, 0.7)"
                  >
                    {item.value}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default FocusGroup;
