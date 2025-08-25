/** @format */

import { Box, TextField } from "@mui/material";

import { ReusableTable } from "../../../common/Table";
import { ReusableButton } from "../../../common/Button";
import { Search } from "@mui/icons-material";

import { searchStyle } from "../../../common/Style";
import { useEffect, useState } from "react";
import { getgrassRootCentreListReq } from "./service/http";
import { formatText } from "../types";
import FileUploadButton from "../../../components/FileUploadButton";
import { useDebounce } from "../../../common/SearchDebounced";
import { useLoading } from "../../hooks/LodingContext";
import { ScaleLoader } from "react-spinners";

const GrassrootsCentre = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [userDetails, setUserDetails] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 500);
  const { isLoading, setLoading } = useLoading();
  const grassRootHeaders = [
    { label: "No", value: "no" },
    { label: "Name", value: "centrename" },
    // { label: "Address", value: "address" },
    // { label: "Contact number", value: "number" },
    { label: "Coach head", value: "coachnames" },
    {
      label: "No Of Student",
      value: "totalathletes",
      sxCell: { textAlign: "center" },
    },
    {
      label: "No. Of Medals",
      value: "totalMedals",
      sxCell: { textAlign: "center" },
    },
  ];
  const fetchGrassRootCentreList = async () => {
    try {
      setLoading(true);
      const grassRootList: any = await getgrassRootCentreListReq({
        page: currentPage + 1,
        items: itemsPerPage,
        search: debouncedSearchQuery,
      });

      const athleteList = await grassRootList?.list.map(
        (val: any, index: number) => ({
          no: index + 1,
          centrename: formatText(val?.centreName),
          coachnames: formatText(val?.coachNames.join("/") || "-"),
          totalathletes: val?.totalAthletes,
          totalMedals: val?.centreTotalMedals,
        })
      );

      setTotalItems(grassRootList?.totalItems);
      setUserDetails(athleteList);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchGrassRootCentreList();
  }, [currentPage, itemsPerPage, debouncedSearchQuery]);
  useEffect(() => {
    setItemsPerPage(10);
    setCurrentPage(0);
  }, [debouncedSearchQuery]);

  return (
    <Box sx={{ padding: 3 }}>
      <Box display="flex" alignItems="center" flexWrap={"wrap"} gap={2} mb={3}>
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
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search..."
              sx={{
                ...searchStyle,
                width: "300px",
                opacity: 1,
              }}
            />
            <ReusableButton
              icon={<Search sx={{ marginLeft: "10px" }} />}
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
        <>
          <ReusableTable
            onImageUpload={res => {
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
            headers={grassRootHeaders}
            rowsPerPage={itemsPerPage}
            currentPage={currentPage}
            rows={userDetails}
            showAvatar={false}
            totalItem={totalItems}
            handleRowPerPage={count => setItemsPerPage(count)}
            handleCurrentPage={count => setCurrentPage(count)}
            isSubRow={false}
            isShowPagination={true}
          />
        </>
      )}
    </Box>
  );
};

export default GrassrootsCentre;
