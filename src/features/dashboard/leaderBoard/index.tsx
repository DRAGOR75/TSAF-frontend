/** @format */

import { useEffect, useState } from "react";
import {
  Box,
  FormControl,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { ReusableTable } from "../../../common/Table";
import { ReusableButton } from "../../../common/Button";
import { CloseRounded, Search } from "@mui/icons-material";
import {
  menuProps,
  menuStyle,
  menuText,
  searchStyle,
  selectStyle,
} from "../../../common/Style";

import FileUploadButton from "../../../components/FileUploadButton";
import { useDebounce } from "../../../common/SearchDebounced";
import { formatText } from "../types";
import {
  getCategoryFlterListReq,
  getLederBoardListReq,
  getMonthlyYearAndMonthFilterReq,
} from "./services/https";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { getWeekFilterReq } from "../overview/services/http";
import { useLoading } from "../../hooks/LodingContext";
import { ScaleLoader } from "react-spinners";
import { monthMapping } from "../../hooks/UseMonthlyFilter";
import FilterDropDown from "../../../common/FilterDropDown";

const LeaderBoardList = () => {
  const [isSelectedMonth, setIsSelectedMonth] = useState<any>(0);
  const [isSelectedYear, setIsSelectedYear] = useState<any>(new Date());
  const [monthArr, setMonthArr] = useState<any[]>([]);
  const [yearArr, setYearArr] = useState<any[]>([]);
  const [userDetails, setUserDetails] = useState([]);
  const [isSubRow, setIsSubRow] = useState(true);
  const [competitionType, setCompetitionType] = useState("weekly");
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const { isLoading, setLoading } = useLoading();
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 500);
  const [weekFilterData, setWeekFilterData] = useState<any[]>([]);
  const [weekDate, setWeekDate] = useState("");
  const [gender, setGender] = useState<string | null>("");
  const [ifscTypeArr, setIfscTypeArr] = useState([]);
  const [nationalTypeArr, setNationalTypeArr] = useState([]);

  const [selectCategory, setSelectCategory] = useState<{
    [key: string]: string;
  } | null>({});
  const handleweekFilterChange = (event: any) => {
    setWeekDate(event.target.value);
  };
  const handleGenderSelect = (selectedGender: string | null) => {
    setSelectCategory({});
    setGender(selectedGender);
  };
  const handleCategorySelect = (
    selectedFilter: { [key: string]: string } | null
  ) => {
    setGender("");
    setSelectCategory({ ...selectedFilter });
  };

  const handleFilterSelect = () => {
    setGender("");
    setSelectCategory({});
  };

  const handleChange = (event: any) => setIsSelectedMonth(event.target.value);
  const athleteHeaders = [
    { label: "No", value: "no" },
    { label: "Sl No", value: "slNo" },
    { label: "Profile", value: "profileImg", cellType: "img" },
    { label: "Name", value: "athleteName" },

    ...(competitionType === "monthly"
      ? [
          {
            label: "Bouldering",
            value: "bouldering",
            sxCell: { textAlign: "center" },
          },
          {
            label: "Speed-Time",
            value: "speedTime",
            sxCell: { textAlign: "center" },
          },
          {
            label: "Lead-Time",
            value: "leadTime",
            sxCell: { textAlign: "center" },
          },
          {
            label: "Lead Hold",
            value: "leadHold",
            sxCell: { textAlign: "center" },
          },
        ]
      : [
          {
            label: "Athlete Group",
            value: "athleteGroup",
            sxCell: { width: "10%" },
          },
          {
            label: "Point Value",
            value: "pointValue",
            sxCell: { textAlign: "center" },
          },
          {
            label: "Real Age",
            value: "realAge",
            sxCell: { textAlign: "center" },
          },
        ]),

    { label: "IFSC Category", value: "ifscCategory" },
    { label: "National Category", value: "nationalCategory" },
  ];
  const handleCompetiton = (type: string) => {
    setCompetitionType(type);
  };
  const fetchWeekFilterList = async () => {
    try {
      const weeklyList = await getWeekFilterReq();
      setWeekFilterData(weeklyList);
      if (weeklyList.length > 0) {
        setWeekDate(weeklyList[0]);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const fetchMonthlyFilterList = async () => {
    try {
      const monthlyList = await getMonthlyYearAndMonthFilterReq();

      setMonthArr(monthlyList.months);
      setYearArr(monthlyList.years.sort((a: any, b: any) => b - a));
      setIsSelectedMonth(monthlyList.months[0]);
      setIsSelectedYear(monthlyList.years[0]);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchWeekFilterList();
    fetchMonthlyFilterList();
    fetchCategoryFilterList();
  }, []);
  const fetchCategoryFilterList = async () => {
    try {
      const ifscTypes = await getCategoryFlterListReq({
        group: "all",
        categoryType: "ifsc",
      });
      const nationalTypes = await getCategoryFlterListReq({
        group: "all",
        categoryType: "national",
      });
      setIfscTypeArr(ifscTypes);
      setNationalTypeArr(nationalTypes);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchLeaderBoardList = async () => {
    try {
      setLoading(true);
      const academyList = await getLederBoardListReq({
        page: currentPage + 1,
        items: itemsPerPage,
        year: isSelectedYear,
        ...(debouncedSearchQuery && { search: debouncedSearchQuery }),
        competitionType,
        ...(gender && { gender }),
        ...(competitionType === "weekly" && { week: weekDate }),
        ...(competitionType === "monthly" && { month: isSelectedMonth }),
        ...(Object.entries(selectCategory as any).length > 0 && {
          [Object.keys(selectCategory as any)[0]]: Object.values(
            selectCategory as any
          )[0],
        }),
      });

      const athleteList =
        academyList?.list?.map((val: any, index: number) => ({
          no: index + 1,
          id: val?.id,
          slNo: val?.slNo,
          athleteName: formatText(`${val?.athleteName}`),
          athleteGroup: formatText(val?.athleteGroup),
          profileImg: val?.profileImg,
          pointValue: val?.pointValue,
          realAge: <strong>{val?.realAge || "-"}</strong>,
          competitionAge: <strong>{val?.age || "-"}</strong>,
          ifscCategory: val?.ifscCategory || "-",
          nationalCategory: formatText(val?.nationalCategory),
          bouldering: <strong>{val?.bouldering || 0}</strong>,
          speedTime: <strong>{val?.speedTime || 0}</strong>,
          leadTime: <strong>{val?.leadTime || 0}</strong>,
          leadHold: <strong>{val?.leadHold || 0}</strong>,
        })) || [];

      setIsSubRow(false);
      setTotalItems(academyList?.totalItems);
      setUserDetails(athleteList);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (competitionType === "weekly" && weekDate) {
      fetchLeaderBoardList();
    } else if (competitionType === "monthly" && isSelectedMonth) {
      fetchLeaderBoardList();
    }
  }, [
    itemsPerPage,
    currentPage,
    debouncedSearchQuery,
    weekDate,
    competitionType,
    isSelectedMonth,
    gender,
    selectCategory,
    isSelectedYear,
  ]);

  useEffect(() => {
    setItemsPerPage(10);
    setCurrentPage(0);
  }, [
    debouncedSearchQuery,
    competitionType,
    weekDate,
    isSelectedMonth,
    gender,
  ]);

  useEffect(() => {
    if (competitionType === "monthly") {
      fetchLeaderBoardList();
    }
  }, [competitionType, selectCategory]);

  return (
    <Box sx={{ padding: 3 }}>
      <Box
        display="flex"
        alignItems="center"
        flexWrap={"wrap"}
        gap={2}
        mb={3}
        minHeight={66}
      >
        <ReusableButton
          text="Weekly Competition"
          onClick={() => {
            handleCompetiton("weekly");
          }}
          sx={{
            background: competitionType === "weekly" ? "#29A9A2" : "#3F3F3F",
            color: "white",
            height: "50px",
            width: "auto",
            borderRadius: "50px",
            padding: "0px 25px",
          }}
        />
        <ReusableButton
          text="Monthly Competition"
          onClick={() => {
            handleCompetiton("monthly");
          }}
          sx={{
            background: competitionType === "monthly" ? "#29A9A2" : "#3F3F3F",
            color: "white",
            height: "50px",
            padding: "0px 25px",
            borderRadius: "50px",
          }}
        />
        {competitionType === "weekly" ? (
          <FormControl
            sx={{
              m: 0,
              color: "white",
              border: "none",
            }}
          >
            <Select
              value={weekDate}
              onChange={handleweekFilterChange}
              displayEmpty
              sx={{
                ...selectStyle,
                height: "50px",
                padding: "0px 25px",
                "& p": { paddingRight: "0px !important" },
              }}
              IconComponent={KeyboardArrowDownIcon}
              MenuProps={menuProps}
            >
              {weekFilterData?.map((item: any) => (
                <MenuItem key={item} value={item} sx={menuStyle}>
                  <Typography sx={menuText}>{item}</Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        ) : (
          <>
            <FormControl sx={{ color: "white" }}>
              <Select
                value={isSelectedMonth}
                onChange={handleChange}
                displayEmpty
                sx={{
                  ...selectStyle,
                  height: "50px",
                  padding: "0px 25px",
                  "& p": { paddingRight: "0px !important" },
                }}
                IconComponent={KeyboardArrowDownIcon}
                MenuProps={menuProps}
              >
                {monthArr?.map((item) => (
                  <MenuItem key={item} value={item} sx={menuStyle}>
                    <Typography sx={{ ...menuText, fontSize: "18px" }}>
                      {monthMapping[item]}
                    </Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl sx={{ color: "white" }}>
              <Select
                value={isSelectedYear}
                onChange={(e) => setIsSelectedYear(e.target.value)}
                displayEmpty
                sx={{
                  ...selectStyle,
                  height: "50px",
                  padding: "0px 25px",
                  "& p": { paddingRight: "0px !important" },
                }}
                IconComponent={KeyboardArrowDownIcon}
                MenuProps={menuProps}
              >
                {yearArr?.map((item) => (
                  <MenuItem key={item} value={item} sx={menuStyle}>
                    <Typography sx={{ ...menuText, fontSize: "18px" }}>
                      {item}
                    </Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </>
        )}
        <FilterDropDown
          showCategory={true}
          ifscSubCategories={ifscTypeArr}
          onFilterSelect={handleFilterSelect}
          onGenderSelect={handleGenderSelect}
          onCategorySelect={handleCategorySelect}
          nationalSubCategories={nationalTypeArr}
        />
        <Box
          ml={"auto"}
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          gap={3}
        >
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            position="relative"
          >
            <TextField
              variant="outlined"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              sx={{
                ...searchStyle,
                width: "300px",
                opacity: 1,
              }}
            />
            <ReusableButton
              onClick={() => {
                if (searchQuery) setSearchQuery("");
              }}
              icon={
                searchQuery ? (
                  <CloseRounded />
                ) : (
                  <Search sx={{ marginLeft: "10px" }} />
                )
              }
              sx={{
                background: "white",
                color: "rgba(41, 169, 162, 1)",
                height: "50px",
                width: "50px",
                borderRadius: "50px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                transition: "width 0.10s ease",
                position: "absolute",
                right: "3px",
                zIndex: 2,
                "&:hover": {
                  backgroundColor: "white",
                },
              }}
            />
          </Box>
          <FileUploadButton />
        </Box>
      </Box>
      {isLoading ? (
        <Box
          height={"75vh"}
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          width={"100%"}
        >
          <ScaleLoader color="#29A9A2" />
        </Box>
      ) : (
        <ReusableTable
          onImageUpload={(res) => {
            const userDetailIndex = userDetails.findIndex(
              (user: any) => user.id === res?.athleteId
            );
            if (userDetailIndex !== -1) {
              const updatedUserDetails: any = [...userDetails];
              updatedUserDetails[userDetailIndex] = {
                ...updatedUserDetails[userDetailIndex],
                profileImg: res?.profileImg,
              };
              setUserDetails(updatedUserDetails);
            }
          }}
          headers={athleteHeaders}
          rowsPerPage={itemsPerPage}
          currentPage={currentPage}
          rows={userDetails}
          showAvatar={true}
          totalItem={totalItems}
          handleRowPerPage={(count) => setItemsPerPage(count)}
          handleCurrentPage={(count) => setCurrentPage(count)}
          isSubRow={isSubRow}
          isShowPagination={true}
        />
      )}
    </Box>
  );
};

export default LeaderBoardList;
