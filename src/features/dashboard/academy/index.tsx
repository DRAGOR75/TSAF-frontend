import { useCallback, useEffect, useRef, useState } from "react";
import {
  Avatar,
  Box,
  FormControl,
  MenuItem,
  Select,
  TextField,
  Typography,
  IconButton,
  InputLabel,
  NativeSelect,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { ScaleLoader } from "react-spinners";
import RestartAltSharpIcon from "@mui/icons-material/RestartAltSharp";
import { ReusableButton } from "../../../common/Button";
import { CloseRounded, Search } from "@mui/icons-material";
import {
  menuProps,
  menuStyle,
  menuText,
  searchStyle,
  selectStyle,
} from "../../../common/Style";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { getAcademyListReq, getAttendanceFilterListReq } from "./service/http";
import { AthleteDetails, formatText } from "../types";

import FilterDropDown from "../../../common/FilterDropDown";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { useDebounce } from "../../../common/SearchDebounced";
import {
  monthMapping,
  useMonthlyFilterContext,
} from "../../hooks/UseMonthlyFilter";
import { useLoading } from "../../hooks/LodingContext";
import DataGridTable from "../../../common/DataGrid";
import {
  GridColDef,
  GridFilterItem,
  GridFilterModel,
  GridRenderCellParams,
} from "@mui/x-data-grid";
import { stringAvatar } from "../../../utils";
import { useNavigate } from "react-router-dom";
import { uploadImgReq } from "../../services/https";

const Academy = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedId, setSelectedId] = useState("");
  const [userDetails, setUserDetails] = useState([]);
  const [attendanceMonth, setAttendanceMonth] = useState<any>([]);
  const [attendanceYear, setAttendanceYear] = useState<any[]>([]);
  const { monthlyFilterData, setSelectedGroup } = useMonthlyFilterContext();
  const [month, setMonth] = useState<number>(0);
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [gender, setGender] = useState<string | null>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewType, setViewType] = useState<string>("personalDetails");
  const debouncedSearchQuery = useDebounce(searchQuery, 500);
  const { isLoading, setLoading } = useLoading();
  const [currentYear, setCurrentYear] = useState(0);
  const [yearArr, setYearArr] = useState<any[]>([]);
  const [filterType, setFilterType] = useState<
    {
      field: string;
      operator: string;
      value: "";
    }[]
  >([]);
  const [activeFilter, setActiveFilter] = useState({
    field: "",
    operator: "",
  });
  const handleChangeMonth = (event: any) => {
    setMonth(event.target.value);
  };
  const navigate = useNavigate();
  const navigatePath = (id: any) => {
    navigate(`/dashboard/athlete/${id}`);
  };

  const handleShowClick = (type: string) => () => {
    setViewType(type);
    setFilterType([]);
    setGender("");
    setSearchQuery("");
  };
  const handleFilterSelect = () => {
    setGender("");
  };

  const handleGenderSelect = (selectedGender: string | null) => {
    setGender(selectedGender);
  };
  const triggerFileInput = (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
    if (fileInputRef.current) {
      setSelectedId(id);
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    event.preventDefault();

    const file = event.target.files?.[0];

    if (!file) {
      console.error("No file selected.");
      return;
    }

    try {
      const fileData = new FormData();
      fileData.set("img", file);
      const fileUploadRes = await uploadImgReq(selectedId, fileData);
      if (fileUploadRes?.fileUpload) {
        const userDetailIndex = userDetails.findIndex(
          (user: any) => user.userId === fileUploadRes?.response[0].athleteId
        );
        if (userDetailIndex !== -1) {
          const updatedImageObj = {
            ...(userDetails[userDetailIndex] as any),
            profileImg: fileUploadRes?.response[0].profileImg as string,
          };
          const updateArr = [...userDetails];
          updateArr[userDetailIndex] =
            updatedImageObj as (typeof updateArr)[number];

          setUserDetails([...updateArr]);
        } else {
          console.error("User not found in userDetails.");
        }

        console.log("File uploaded successfully:", fileUploadRes?.response[0]);
      }
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };

  const handleFilterChange = (field: string, value: any) => {
    const filterIndex = filterType?.findIndex(val => val?.field === field);
    if (filterIndex === -1) {
      setFilterType([
        ...filterType,
        {
          operator: activeFilter.operator,
          field: field,
          value,
        },
      ]);
    } else {
      filterType[filterIndex] = {
        ...filterType[filterIndex],
        operator: activeFilter.operator,
        field: field,
        value,
      };
      setFilterType([...filterType]);
    }
  };

  const monthlyCompetitionHeaders: GridColDef[] = [
    {
      field: "no",
      headerName: "No",
      width: 90,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{Number(params.id)}</Typography>
      ),
    },
    {
      field: "slNo",
      headerName: "Sl No",
      width: 90,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
    },
    {
      field: "profileImg",
      headerName: "Profile",
      width: 150,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Box
          sx={{
            position: "relative",
            display: "inline-block",
            width: 50,
            height: 50,
            overflow: "hidden",
          }}
        >
          {params?.value !== "" ? (
            <Avatar
              src={params?.value}
              sx={{
                width: "100%",
                height: "100%",
                transition: "transform 0.3s ease",
                "&:hover": {
                  transform: "scale(1.2)",
                },
              }}
            />
          ) : (
            <Avatar
              {...stringAvatar(params.row.athleteName)}
              sx={{
                width: "100%",
                height: "100%",
                transition: "transform 0.3s ease",
                "&:hover": {
                  transform: "scale(1.2)",
                },
              }}
            />
          )}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              bgcolor: "rgba(0, 0, 0, 0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1,
              color: "#fff",
              cursor: "pointer",
              borderRadius: "50%",
              opacity: 0,
              transition: "opacity 0.3s ease",
              "&:hover": {
                opacity: 1,
              },
            }}
            onClick={e => triggerFileInput(params?.row?.userId, e)}
          >
            <CameraAltIcon sx={{ fontSize: "15px" }} />
          </Box>
          <input
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            ref={fileInputRef}
            onChange={e => {
              handleFileChange(e);
            }}
          />
        </Box>
      ),
    },
    {
      field: "athleteName",
      headerName: "Name",
      flex: 1,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
      filterOperators: [
        {
          label: "Contains",
          value: "contains",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Contains",
          value: "notContains",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Equals",
          value: "equals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Equals",
          value: "notEquals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Starts With",
          value: "startsWith",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Ends With",
          value: "endsWith",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
      ],
    },
    {
      field: "coach",
      headerName: "Coach",
      flex: 1,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
      filterOperators: [
        {
          label: "Contains",
          value: "contains",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("coach", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Contains",
          value: "notContains",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("coach", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Equals",
          value: "equals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("coach", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Equals",
          value: "notEquals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("coach", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Starts With",
          value: "startsWith",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("coach", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Ends With",
          value: "endsWith",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("coach", e.target.value);
                }
              }}
            />
          ),
        },
      ],
    },
    {
      field: "centre",
      headerName: "Centre",
      flex: 1,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
      filterOperators: [
        {
          label: "Contains",
          value: "contains",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("centre", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Contains",
          value: "notContains",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("centre", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Equals",
          value: "equals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("centre", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Equals",
          value: "notEquals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("centre", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Starts With",
          value: "startsWith",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("centre", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Ends With",
          value: "endsWith",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("centre", e.target.value);
                }
              }}
            />
          ),
        },
      ],
    },
    {
      field: "bouldering",
      headerName: "Bouldering",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
    },
    {
      field: "speedTime",
      headerName: "Speed Time",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
    },
    {
      field: "leadHold",
      headerName: "Lead Hold / Time",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography> {params.value + " / " + params?.row?.leadTime}</Typography>
      ),
    },
    {
      field: "year",
      headerName: "Year",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
    },
    {
      field: "action",
      headerName: "Action",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <IconButton sx={{ width: "40px", height: "40px" }}>
          <Typography
            sx={{
              fontSize: "20px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
            onClick={() => {
              navigatePath(params.row.userId);
            }}
          >
            <VisibilityIcon />
          </Typography>
        </IconButton>
      ),
    },
  ];

  const personalDetailsHeaders: GridColDef[] = [
    {
      field: "no",
      headerName: "No",
      width: 90,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.id}</Typography>
      ),
    },
    {
      field: "slNo",
      headerName: "Sl No",
      width: 90,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
    },
    {
      field: "profileImg",
      headerName: "Profile",
      width: 150,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Box
          sx={{
            position: "relative",
            display: "inline-block",
            width: 50,
            height: 50,
            overflow: "hidden",
          }}
        >
          {params?.value !== "" ? (
            <Avatar
              src={params?.value}
              sx={{
                width: "100%",
                height: "100%",
                transition: "transform 0.3s ease",
                "&:hover": {
                  transform: "scale(1.2)",
                },
              }}
            />
          ) : (
            <Avatar
              {...stringAvatar(params.row.athleteName)}
              sx={{
                width: "100%",
                height: "100%",
                transition: "transform 0.3s ease",
                "&:hover": {
                  transform: "scale(1.2)",
                },
              }}
            />
          )}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              bgcolor: "rgba(0, 0, 0, 0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1,
              color: "#fff",
              cursor: "pointer",
              borderRadius: "50%",
              opacity: 0,
              transition: "opacity 0.3s ease",
              "&:hover": {
                opacity: 1,
              },
            }}
            onClick={e => triggerFileInput(params?.row?.userId, e)}
          >
            <CameraAltIcon sx={{ fontSize: "15px" }} />
          </Box>
          <input
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            ref={fileInputRef}
            onChange={e => {
              handleFileChange(e);
            }}
          />
        </Box>
      ),
    },
    {
      field: "athleteName",
      headerName: "Name",
      width: 220,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
      filterOperators: [
        {
          label: "Contains",
          value: "contains",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Contains",
          value: "notContains",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Equals",
          value: "equals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Equals",
          value: "notEquals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Starts With",
          value: "startsWith",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Ends With",
          value: "endsWith",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
      ],
    },

    {
      field: "coach",
      headerName: "Coach",
      flex: 1,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
      filterOperators: [
        {
          label: "Contains",
          value: "contains",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("coach", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Contains",
          value: "notContains",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("coach", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Equals",
          value: "equals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("coach", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Equals",
          value: "notEquals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("coach", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Starts With",
          value: "startsWith",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("coach", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Ends With",
          value: "endsWith",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("coach", e.target.value);
                }
              }}
            />
          ),
        },
      ],
    },

    {
      field: "gender",
      headerName: "Gender",
      flex: 1,
      filterOperators: [
        {
          label: "Equals",
          value: "equals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (_params: any) => (
            <FormControl fullWidth>
              <InputLabel variant="standard" htmlFor="uncontrolled-native">
                Age
              </InputLabel>
              <NativeSelect
                inputProps={{
                  name: "age",
                  id: "uncontrolled-native",
                }}
                onKeyDown={(e: any) => {
                  if (e.key === "Enter") {
                    handleFilterChange("gender", e.target.value);
                  }
                }}
              >
                <option value={"male"}>Male</option>
                <option value={"female"}>Female</option>
              </NativeSelect>
            </FormControl>
          ),
        },
      ],
    },
    {
      headerName: "Real Age",
      field: "realAge",
      flex: 1,
      filterOperators: [
        {
          label: "Equals",
          value: "equals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("realAge", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Equals",
          value: "notEquals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("realAge", e.target.value);
                }
              }}
            />
          ),
        },
      ],
    },
    {
      headerName: "Competition Age",
      field: "competitionAge",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
    },
    {
      headerName: "DOB",
      field: "dob",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
    },
    {
      headerName: "Blood Group",
      field: "bloodGroup",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
    },
    {
      field: "centre",
      headerName: "Centre",
      flex: 1,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
      filterOperators: [
        {
          label: "Contains",
          value: "contains",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("centre", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Contains",
          value: "notContains",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("centre", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Equals",
          value: "equals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("centre", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Equals",
          value: "notEquals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("centre", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Starts With",
          value: "startsWith",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("centre", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Ends With",
          value: "endsWith",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("centre", e.target.value);
                }
              }}
            />
          ),
        },
      ],
    },
    {
      headerName: "IFSC Category",
      field: "ifscCategory",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
    },
    {
      headerName: "National Category",
      field: "nationalCategory",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
    },
    {
      headerName: "Action",
      field: "action",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <IconButton sx={{ width: "40px", height: "40px" }}>
          <Typography
            sx={{
              fontSize: "20px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
            onClick={() => {
              navigatePath(params.row.userId);
            }}
          >
            <VisibilityIcon />
          </Typography>
        </IconButton>
      ),
    },
  ];

  const attendanceHeaders: GridColDef[] = [
    {
      field: "no",
      headerName: "No",
      width: 90,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.id}</Typography>
      ),
    },
    {
      field: "slNo",
      headerName: "Sl No",
      width: 90,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
    },
    {
      field: "profileImg",
      headerName: "Profile",
      width: 150,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Box
          sx={{
            position: "relative",
            display: "inline-block",
            width: 50,
            height: 50,
            overflow: "hidden",
          }}
        >
          {params?.value !== "" ? (
            <Avatar
              src={params?.value}
              sx={{
                width: "100%",
                height: "100%",
                transition: "transform 0.3s ease",
                "&:hover": {
                  transform: "scale(1.2)",
                },
              }}
            />
          ) : (
            <Avatar
              {...stringAvatar(params.row.athleteName)}
              sx={{
                width: "100%",
                height: "100%",
                transition: "transform 0.3s ease",
                "&:hover": {
                  transform: "scale(1.2)",
                },
              }}
            />
          )}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              bgcolor: "rgba(0, 0, 0, 0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1,
              color: "#fff",
              cursor: "pointer",
              borderRadius: "50%",
              opacity: 0,
              transition: "opacity 0.3s ease",
              "&:hover": {
                opacity: 1,
              },
            }}
            onClick={e => triggerFileInput(params?.row?.userId, e)}
          >
            <CameraAltIcon sx={{ fontSize: "15px" }} />
          </Box>
          <input
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            ref={fileInputRef}
            onChange={e => {
              handleFileChange(e);
            }}
          />
        </Box>
      ),
    },
    {
      field: "athleteName",
      headerName: "Name",
      flex: 1,
      width: 350,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
      filterOperators: [
        {
          label: "Contains",
          value: "contains",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Contains",
          value: "notContains",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Equals",
          value: "equals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Not Equals",
          value: "notEquals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Starts With",
          value: "startsWith",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
        {
          label: "Ends With",
          value: "endsWith",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (params: any) => (
            <TextField
              style={{ height: "100%" }}
              sx={{
                "& .MuiTextField-root": {
                  height: "100%",
                },
                "& .MuiInput-underline": {
                  height: "100%",
                },
              }}
              {...params}
              variant="standard"
              placeholder="Search..."
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  handleFilterChange("athleteName", e.target.value);
                }
              }}
            />
          ),
        },
      ],
    },
    {
      headerName: "Gender",
      field: "gender",
      flex: 1,
      filterOperators: [
        {
          label: "Equals",
          value: "equals",
          getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.value) {
              return null;
            }
            return ({ value }: any) =>
              value
                ?.toString()
                .toLowerCase()
                .includes(filterItem.value.toLowerCase());
          },
          InputComponent: (_params: any) => (
            <FormControl fullWidth>
              <InputLabel variant="standard" htmlFor="uncontrolled-native">
                Age
              </InputLabel>
              <NativeSelect
                inputProps={{
                  name: "age",
                  id: "uncontrolled-native",
                }}
                onKeyDown={(e: any) => {
                  if (e.key === "Enter") {
                    handleFilterChange("gender", e.target.value);
                  }
                }}
              >
                <option value={"male"}>Male</option>
                <option value={"female"}>Female</option>
              </NativeSelect>
            </FormControl>
          ),
        },
      ],
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
    },
    {
      headerName: "S & C",
      field: "sAndC",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
    },
    {
      headerName: "Physio",
      field: "physio",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
    },
    {
      headerName: "Massage",
      field: "massage",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
    },
    {
      headerName: "Climbing",
      field: "climbing",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
      ),
    },
    {
      headerName: "Action",
      field: "action",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <IconButton sx={{ width: "40px", height: "40px" }}>
          <Typography
            sx={{
              fontSize: "20px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
            onClick={() => {
              navigatePath(params.row.userId);
            }}
          >
            <VisibilityIcon />
          </Typography>
        </IconButton>
      ),
    },
  ];
  const headersMapping: { [key: string]: GridColDef[] } = {
    personalDetails: personalDetailsHeaders,
    monthlyCompetition: monthlyCompetitionHeaders,
    attendance: attendanceHeaders,
  };

  const fetchPersonalDetails = async () => {
    try {
      setLoading(true);
      const academyList: any = await getAcademyListReq(
        {
          page: currentPage + 1,
          items: itemsPerPage,
          ...(debouncedSearchQuery && { search: debouncedSearchQuery }),
          ...(gender && { gender }),
          listType: "personal-details",
        },
        filterType
      );

      const athleteList = await academyList?.personalDetails?.list.map(
        (val: AthleteDetails, index: number) => ({
          userId: val?.id,
          id: index + 1,
          slNo: val?.slNo,
          athleteName: formatText(`${val?.athleteName}`),
          gender: formatText(val?.gender),
          coach: formatText(val.coaches?.length ? val.coaches.join("/") : "-"),
          profileImg: val.profileImg,
          dob: val?.dob,
          realAge: val?.realAge || "-",
          competitionAge: val?.competitionAge || "-",
          ifscCategory: formatText(val?.ifscCategory || "-"),
          nationalCategory: formatText(val?.nationalCategory),
          centre: formatText(val?.centre),
          month: formatText(val?.month),
          bloodGroup: val?.bloodGroup,
        })
      );
      setTotalItems(academyList?.personalDetails?.totalItems);
      setUserDetails(athleteList);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };
  const fetchMonthlyCompetition = async () => {
    try {
      setLoading(true);
      if (month) {
        const monthlyList: any = await getAcademyListReq(
          {
            page: currentPage + 1,
            items: itemsPerPage,
            ...(debouncedSearchQuery && { search: debouncedSearchQuery }),
            ...(gender && { gender }),
            ...(month && { month }),
            year: currentYear,
            listType: "monthly-competition",
          },
          filterType
        );

        const monthlyCompetitionList =
          await monthlyList?.athleteDetails?.list.map(
            (val: AthleteDetails, index: number) => ({
              userId: val?.id,
              id: index + 1,
              slNo: val?.slNo,
              athleteName: formatText(`${val?.athleteName}`),
              gender: formatText(val?.gender),
              coach: formatText(
                val.coaches && val.coaches?.length > 0
                  ? val.coaches.join("/")
                  : "-"
              ),
              profileImg: val.profileImg,
              group: formatText(val?.group),
              realAge: val?.realAge || "-",
              ifscCategory: formatText(val?.ifscCategory || "-"),
              nationalCategory: formatText(val?.nationalCategory),
              centre: formatText(val?.centre),
              month: formatText(val?.month),
              year: formatText(val?.year),
              bouldering: val?.bouldering || "-",
              speedTime: val?.speedTime || "-",
              leadTime: val?.leadTime || "-",
              leadHold: val?.leadHold || "-",
            })
          );
        setTotalItems(monthlyList?.athleteDetails?.totalItems);
        // setYearArr(monthlyList.filter?.monthFilter?.year);
        setUserDetails(monthlyCompetitionList);
        setLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch Attendance Data
  const fetchAttendance = async () => {
    try {
      setLoading(true);
      const attendanceList: any = await getAcademyListReq(
        {
          page: currentPage + 1,
          items: itemsPerPage,
          ...(debouncedSearchQuery && { search: debouncedSearchQuery }),
          ...(gender && { gender }),
          ...(month && { month }),
          listType: "attendance",
          year: currentYear,
        },
        filterType
      );

      const attendanceData = attendanceList?.list.map(
        (val: any, index: number) => ({
          userId: val?.id,
          id: index + 1,
          slNo: val?.slNo,
          athleteName: formatText(`${val?.athleteName}`),
          gender: formatText(val?.gender),
          profileImg: val?.profileImg,
          sAndC: val?.sAndCAttendance,
          physio: val?.physioAttendance,
          massage: val?.massageAttendance,
          climbing: val?.academyClimbingAttendance,
        })
      );
      setTotalItems(attendanceList?.totalItems);
      setUserDetails(attendanceData);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };
  const fetchAttendanceFilter = async () => {
    try {
      const filterList = await getAttendanceFilterListReq();
      const sortedMonths = filterList?.month.sort(
        (a: number, b: number) => a - b
      );

      const attendanceFilterData = [...new Set(sortedMonths)].map(
        (month: any) => ({
          month: monthMapping[Number(month)],
          monthNumber: Number(month),
        })
      );
      setAttendanceMonth(attendanceFilterData);
      setAttendanceYear(filterList.year);
    } catch (error) {
      console.error("Error fetching attendance filters: ", error);
    }
  };
  useEffect(() => {
    fetchAttendanceFilter();
  }, []);

  useEffect(() => {
    if (viewType === "personalDetails") {
      fetchPersonalDetails();
    } else if (viewType === "monthlyCompetition") {
      fetchMonthlyCompetition();
    } else if (viewType === "attendance") {
      fetchAttendance();
    }
  }, [
    currentPage,
    debouncedSearchQuery,
    gender,
    viewType,
    month,
    itemsPerPage,
    filterType,
    currentYear,
  ]);

  useEffect(() => {
    setItemsPerPage(10);
    setCurrentPage(0);
    setSelectedGroup("academy");
  }, [gender, debouncedSearchQuery, month, viewType]);

  useEffect(() => {
    if (viewType === "monthlyCompetition" || viewType === "attendance") {
      const currentMonth = new Date().getMonth() + 1;
      const allMonthFilterYears = [
        ...new Set(monthlyFilterData.map(item => item.year).flat()),
      ].sort((a, b) => b - a);
      const availableMonths =
        viewType === "monthlyCompetition"
          ? monthlyFilterData.map(month => month.monthNumber)
          : attendanceMonth.map((month: any) => month.monthNumber);
      setYearArr(allMonthFilterYears);

      const sortedYears = [...attendanceYear].sort((a, b) => b - a);
      const defaultYear =
        allMonthFilterYears.length > 0
          ? viewType === "monthlyCompetition"
            ? allMonthFilterYears[0]
            : sortedYears[0]
          : new Date().getFullYear();
      setCurrentYear(defaultYear);
      if (availableMonths.includes(currentMonth)) {
        setMonth(currentMonth);
      } else {
        const latestMonth = Math.max(...availableMonths);
        setMonth(latestMonth);
      }
    }
  }, [viewType]);
  const onFilterChange = useCallback((filterModel: GridFilterModel) => {
    const { field, operator } = filterModel?.items[0] || {};
    setActiveFilter({ field, operator });
  }, []);
  const handleYearFilterChange = (event: any) => {
    setCurrentYear(event.target.value);
  };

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
        <Typography variant="h6" ml={1}>
          Academy
        </Typography>
        <ReusableButton
          text="Personal Details"
          sx={{
            background: viewType === "personalDetails" ? "#29A9A2" : "#3F3F3F",
            color: "white",
            height: "50px",
            padding: "0px 25px",
            borderRadius: "50px",
            letterSpacing: "1px",
            fontWeight: "520",
            "&:hover": {
              backgroundColor:
                viewType === "personalDetails" ? "#29A9A2" : "#3F3F3F",
            },
          }}
          onClick={handleShowClick("personalDetails")}
        />
        <ReusableButton
          text="Monthly Competitions"
          sx={{
            background:
              viewType === "monthlyCompetition" ? "#29A9A2" : "#3F3F3F",
            color: "white",
            height: "50px",
            padding: "0px 25px",
            borderRadius: "50px",
            letterSpacing: "1px",
            fontWeight: "520",
            "&:hover": {
              backgroundColor:
                viewType === "monthlyCompetition" ? "#29A9A2" : "#3F3F3F",
            },
          }}
          onClick={handleShowClick("monthlyCompetition")}
        />
        <ReusableButton
          text="Attendance"
          sx={{
            background: viewType === "attendance" ? "#29A9A2" : "#3F3F3F",
            color: "white",
            height: "50px",
            padding: "0px 25px",
            borderRadius: "50px",
            letterSpacing: "1px",
            fontWeight: "520",
            "&:hover": {
              backgroundColor:
                viewType === "attendance" ? "#29A9A2" : "#3F3F3F",
            },
          }}
          onClick={handleShowClick("attendance")}
        />
        {viewType === "attendance" ? (
          <>
            <FormControl
              sx={{
                m: 0,
                minWidth: 160,
                color: "white",
                border: "none",
              }}
            >
              <Select
                value={month}
                onChange={handleChangeMonth}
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
                {attendanceMonth?.map((item: any) => (
                  <MenuItem
                    key={item.month}
                    value={item.monthNumber}
                    sx={menuStyle}
                  >
                    <Typography sx={menuText}>{item.month}</Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl
              sx={{
                m: 0,
                minWidth: 120,
                color: "white",
                border: "none",
              }}
            >
              <Select
                value={currentYear}
                onChange={handleYearFilterChange}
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
                {attendanceYear?.map((item: any) => (
                  <MenuItem key={item} value={item} sx={menuStyle}>
                    <Typography sx={menuText}>{item}</Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <ReusableButton
              icon={<RestartAltSharpIcon />}
              sx={{
                backgroundColor: "#29A9A2",
                color: "white",
                height: "50px",
                width: "50px",
                minWidth: "0px !important",
                borderRadius: "50px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                margin: "0px",
                "& .MuiButton-startIcon": {
                  margin: "0px",
                  scale: "1.5",
                },
                "& :hover": {
                  backgroundColor: "#3F3F3F",
                },
              }}
              onClick={() => {
                setFilterType([]);
                setGender("");
                setSearchQuery("");
              }}
            ></ReusableButton>
          </>
        ) : viewType === "monthlyCompetition" ? (
          <>
            <FormControl
              sx={{
                m: 0,
                minWidth: 160,
                color: "white",
                border: "none",
              }}
            >
              <Select
                value={month}
                onChange={handleChangeMonth}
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
                {monthlyFilterData?.map(item => (
                  <MenuItem
                    key={item.month}
                    value={item.monthNumber}
                    sx={menuStyle}
                  >
                    <Typography sx={menuText}>{item.month}</Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl
              sx={{
                m: 0,
                minWidth: 120,
                color: "white",
                border: "none",
              }}
            >
              <Select
                value={currentYear}
                onChange={handleYearFilterChange}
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
                {yearArr.map((item: any) => (
                  <MenuItem key={item} value={item} sx={menuStyle}>
                    <Typography sx={menuText}>{item}</Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FilterDropDown
              onFilterSelect={handleFilterSelect}
              onGenderSelect={handleGenderSelect}
              showMaxFilter={true}
            />
            <ReusableButton
              icon={<RestartAltSharpIcon />}
              sx={{
                backgroundColor: "#29A9A2",
                color: "white",
                height: "50px",
                width: "50px",
                minWidth: "0px !important",
                borderRadius: "50px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                margin: "0px",
                "& .MuiButton-startIcon": {
                  margin: "0px",
                  scale: "1.5",
                },
                "& :hover": {
                  backgroundColor: "#3F3F3F",
                },
              }}
              onClick={() => {
                setFilterType([]);
                setGender("");
                setSearchQuery("");
              }}
            ></ReusableButton>
          </>
        ) : (
          <>
            <FilterDropDown
              onFilterSelect={handleFilterSelect}
              onGenderSelect={handleGenderSelect}
            />
            <ReusableButton
              icon={<RestartAltSharpIcon />}
              sx={{
                backgroundColor: "#29A9A2",
                color: "white",
                height: "50px",
                width: "50px",
                minWidth: "0px !important",
                borderRadius: "50px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                margin: "0px",
                "& .MuiButton-startIcon": {
                  margin: "0px",
                  scale: "1.5",
                },
                "& :hover": {
                  backgroundColor: "#3F3F3F",
                },
              }}
              onClick={() => {
                setFilterType([]);
                setGender("");
                setSearchQuery("");
              }}
            ></ReusableButton>
          </>
        )}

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
          {/* <FileUploadButton /> */}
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
          <DataGridTable
            rowHeight={66}
            rows={userDetails}
            columns={headersMapping[viewType]}
            onFilterModelChange={onFilterChange}
            currentPage={currentPage}
            pageSize={itemsPerPage}
            rowCount={totalItems}
            onPaginationModalChange={(pageDetails: {
              page: number;
              pageSize: number;
            }) => {
              const { page, pageSize } = pageDetails || {};
              if (currentPage !== page) {
                setCurrentPage(page);
              }
              if (itemsPerPage !== pageSize) {
                setItemsPerPage(pageSize);
              }
            }}
          />
        </>
      )}
    </Box>
  );
};

export default Academy;
