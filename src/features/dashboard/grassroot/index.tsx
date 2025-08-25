import {
  Avatar,
  Box,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  NativeSelect,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
} from "@mui/material";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { useNavigate } from "react-router-dom";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { ReusableButton } from "../../../common/Button";
import { CloseRounded, Search } from "@mui/icons-material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  menuProps,
  menuStyle,
  menuText,
  searchStyle,
  selectStyle,
} from "../../../common/Style";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  getgrassRootListReq,
  getgrassRootMonthAndYearFilterReq,
} from "./service/http";
import { AthleteDetails, formatText } from "../types";
import FilterDropDown from "../../../common/FilterDropDown";
import FileUploadButton from "../../../components/FileUploadButton";
import { useDebounce } from "../../../common/SearchDebounced";
import {
  monthMapping,
  useMonthlyFilterContext,
} from "../../hooks/UseMonthlyFilter";
import { useLoading } from "../../hooks/LodingContext";
import { ScaleLoader } from "react-spinners";
import DataGridTable from "../../../common/DataGrid";
import {
  GridColDef,
  GridFilterItem,
  GridFilterModel,
  GridRenderCellParams,
} from "@mui/x-data-grid";
import { stringAvatar } from "../../../utils";
import { uploadImgReq } from "../../services/https";

const Grassroot = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedId, setSelectedId] = useState("");
  const { isLoading, setLoading } = useLoading();
  const [filterCentre, setFilterCentre] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [userDetails, setUserDetails] = useState<any>([]);
  const [viewType, setViewType] = useState<string>("personalDetails");
  const [centreItems, setCentreItems] = useState([]);
  const [month, setMonth] = useState(0);
  const { monthlyFilterData, setSelectedGroup } = useMonthlyFilterContext();
  const [filterSort, setFilterSort] = useState<string | null>("");
  const [gender, setGender] = useState<string | null>("");
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 500);
  const [currentMonth, setCurrentMonth] = useState<string>("");
  const [currentYear, setCurrentYear] = useState(0);
  const [monthArr, setMonthArr] = useState<any[]>([]);
  const [yearArr, setYearArr] = useState<any[]>([]);
  const [yearMonthArr, setYearMonthArr] = useState<any[]>([]);
  const [tableFilters, setTableFilters] = useState<any>({
    athleteName: "",
    coach: "",
    centre: "",
  });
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
  const handleFilterSelect = (selectedFilter: string | null) => {
    setGender("");
    setFilterSort(selectedFilter);
  };
  const navigate = useNavigate();
  const navigatePath = (id: any) => {
    navigate(`/dashboard/athlete/${id}`);
  };
  const handleGenderSelect = (selectedGender: string | null) => {
    setFilterSort("");
    setGender(selectedGender);
  };
  const handleChangeMonth = (event: any) => {
    setMonth(event.target.value);
  };
  const handleCentreChange = (event: SelectChangeEvent) => {
    setFilterCentre(event.target.value);
  };
  const handleWeeklyMonthFilterChange = (event: any) => {
    setCurrentMonth(event.target.value);
  };
  const handleWeeklyYearFilterChange = (event: any) => {
    setCurrentYear(event.target.value);
  };

  const triggerFileInput = (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
    if (fileInputRef.current) {
      setSelectedId(id);
      fileInputRef.current.click();
    }
  };
  const onFilterChange = useCallback((filterModel: GridFilterModel) => {
    const { field, operator } = filterModel?.items[0] || {};
    setActiveFilter({ field, operator });
  }, []);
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
        const updatedUserDetails = userDetails.map((user: any) =>
          user.userId === fileUploadRes?.response[0].athleteId
            ? {
                ...user,
                profileImg: fileUploadRes?.response[0].profileImg as string,
              }
            : user
        );
        setUserDetails([...updatedUserDetails]);
      } else {
        console.error("User not found in userDetails.");
      }

      console.log("File uploaded successfully:", fileUploadRes?.response[0]);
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
        <Typography>{params.value}</Typography>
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
      field: "centre",
      headerName: "Centre",
      flex: 1,
      width: 180,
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
                  setTableFilters({
                    ...tableFilters,
                    centre: e.target.value as string,
                  });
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
      width: 200,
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
        <Typography>{params.value}</Typography>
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
      filterable: false,
      disableColumnMenu: true,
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

  const weeklyCompetitionHeaders = [
    {
      field: "no",
      headerName: "No",
      width: 90,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Typography>{params.value}</Typography>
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
      width: 250,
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
                  setTableFilters({
                    ...tableFilters,
                    athleteName: e.target.value as string,
                  });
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
                  setTableFilters({
                    ...tableFilters,
                    coach: e.target.value as string,
                  });
                }
              }}
            />
          ),
        },
      ],
    },
    {
      headerName: "Week",
      field: "competitionDate",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => {
        return <Typography>{params.value}</Typography>;
      },
    },
    {
      headerName: "Point",
      field: "point",
      flex: 1,
      filterable: false,
      disableColumnMenu: true,
    },
    {
      field: "centre",
      headerName: "Centre",
      width: 250,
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
                  setTableFilters({
                    ...tableFilters,
                    centre: e.target.value as string,
                  });
                }
              }}
            />
          ),
        },
      ],
    },
    {
      headerName: "Action",
      field: "action",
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

  const handleShowClick = (type: string) => () => {
    setViewType(type);
  };
  const headersMapping: { [key: string]: GridColDef[] } = {
    personalDetails: personalDetailsHeaders,
    monthlyCompetition: monthlyCompetitionHeaders,
    weeklyCompetition: weeklyCompetitionHeaders,
  };

  const fetchPersonalDetails = async () => {
    try {
      setLoading(true);
      const academyList: any = await getgrassRootListReq({
        page: currentPage + 1,
        items: itemsPerPage,
        ...(debouncedSearchQuery && { search: debouncedSearchQuery }),
        ...(gender && { gender }),
        ...(filterCentre && { centre: filterCentre }),
        listType: "personal-details",
        ...tableFilters,
      });

      const athleteList = await academyList?.personalDetails?.list.map(
        (val: AthleteDetails, index: number) => ({
          id: index + 1,
          userId: val?.id,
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
          bloodGroup: val?.bloodGroup || "-",
        })
      );
      setCentreItems(academyList?.filter?.centre);
      setTotalItems(academyList?.personalDetails?.totalItems);
      setUserDetails(athleteList);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };
  //fetch monthly data
  const fetchMonthlyCompetition = async () => {
    try {
      setLoading(true);
      const monthlyList: any = await getgrassRootListReq({
        page: currentPage + 1,
        items: itemsPerPage,
        search: debouncedSearchQuery,
        sort: filterSort,
        gender: gender,
        month: month,
        centre: filterCentre,
        year: currentYear,
        listType: "monthly-competition",
        ...tableFilters,
      });

      const monthlyCompetitionList =
        await monthlyList?.athleteDetails?.list.map(
          (val: AthleteDetails, index: number) => ({
            id: index + 1,
            userId: val?.id,
            slNo: val?.slNo,
            athleteName: formatText(`${val?.athleteName}`),
            gender: formatText(val?.gender),
            coach: formatText(
              val.coaches?.length ? val.coaches.join("/") : "-"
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
      setCentreItems(monthlyList?.filter?.centre);
      setTotalItems(monthlyList?.athleteDetails?.totalItems);
      setUserDetails(monthlyCompetitionList);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchWeeklyCompetition = async () => {
    try {
      setLoading(true);
      const monthIndex = monthMapping.findIndex(val => val === currentMonth);
      const weeklyCompetitionList: any = await getgrassRootListReq({
        page: currentPage + 1,
        items: itemsPerPage,
        month: monthIndex,
        year: currentYear,
        ...(debouncedSearchQuery && { search: debouncedSearchQuery }),
        ...(gender && { gender }),
        ...(filterCentre && { centre: filterCentre }),
        listType: "weekly-competition",
        ...tableFilters,
      });

      const weeklyList = weeklyCompetitionList?.athleteDetails?.list?.map(
        (val: any, index: number) => {
          return {
            id: index + 1,
            userId: val?.athleteId,
            slNo: val?.slNo,
            athleteName: formatText(`${val?.athleteName}`),
            gender: formatText(val?.gender),
            profileImg: val?.profileImg,
            coach: formatText(
              val.coachNames?.length ? val.coachNames.join("/") : "-"
            ),
            point: val?.point || 0,
            competitionDate: val?.competitionDate,
            centre: formatText(val?.centre),
          };
        }
      );
      setCentreItems(weeklyCompetitionList?.filter.centre);
      setTotalItems(weeklyCompetitionList?.athleteDetails?.totalItems);
      setUserDetails(weeklyList);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };
  const fetchWeekFilterList = async () => {
    try {
      const weeklyFilterList: { months: number[]; years: number[] } =
        await getgrassRootMonthAndYearFilterReq();
      setMonthArr(weeklyFilterList?.months.map(val => monthMapping[val]));
      setYearArr(weeklyFilterList?.years);
      setCurrentMonth(
        monthMapping[weeklyFilterList.months.sort().reverse()[0]]
      );
      setCurrentYear(weeklyFilterList.years[0]);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchWeekFilterList();
  }, [viewType === "weeklyCompetition"]);

  useEffect(() => {
    if (viewType === "personalDetails") {
      fetchPersonalDetails();
    } else if (viewType === "monthlyCompetition") {
      fetchMonthlyCompetition();
      setSelectedGroup("grassroot");
    } else if (viewType === "weeklyCompetition") {
      if (currentMonth && currentYear) {
        fetchWeeklyCompetition();
      }
    }
  }, [
    currentPage,
    debouncedSearchQuery,
    filterSort,
    gender,
    viewType,
    filterCentre,
    month,
    currentMonth,
    tableFilters,
    currentYear,
  ]);

  useEffect(() => {
    setItemsPerPage(10);
    setCurrentPage(0);
  }, [filterSort, gender, debouncedSearchQuery, month, viewType, filterCentre]);
  useEffect(() => {
    if (viewType === "monthlyCompetition") {
      const currentMonth = new Date().getMonth() + 1;
      const allMonthFilterYears = [
        ...new Set(monthlyFilterData.map(item => item.year).flat()),
      ].sort((a, b) => b - a);
      const availableMonths = monthlyFilterData.map(month => month.monthNumber);
      setYearMonthArr(allMonthFilterYears);
      setCurrentYear(allMonthFilterYears[0]);
      if (availableMonths.includes(currentMonth)) {
        setMonth(currentMonth);
      } else {
        const latestMonth = Math.max(...availableMonths);
        setMonth(latestMonth);
      }
    }
  }, [viewType]);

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
        <Box
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          gap={2}
        >
          <Typography variant="h6" ml={1}>
            Grassroot
          </Typography>
          <ReusableButton
            text="Personal Details"
            sx={{
              background:
                viewType === "personalDetails" ? "#29A9A2" : "#3F3F3F",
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
            text="Weekly Competitions"
            sx={{
              background:
                viewType === "weeklyCompetition" ? "#29A9A2" : "#3F3F3F",
              color: "white",
              height: "50px",
              padding: "0px 25px",
              borderRadius: "50px",
              letterSpacing: "1px",
              fontWeight: "520",
              "&:hover": {
                backgroundColor:
                  viewType === "weeklyCompetition" ? "#29A9A2" : "#3F3F3F",
              },
            }}
            onClick={handleShowClick("weeklyCompetition")}
          />
          <FormControl sx={{ color: "white", border: "none" }}>
            <Select
              value={filterCentre}
              onChange={handleCentreChange}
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
              <MenuItem value="" sx={menuStyle}>
                <Typography sx={menuText}>All Centre</Typography>
              </MenuItem>
              {centreItems?.map(item => (
                <MenuItem key={item} value={item} sx={menuStyle}>
                  <Typography sx={menuText}>{formatText(item)}</Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          {viewType === "monthlyCompetition" && (
            <>
              <FormControl
                sx={{
                  m: 0,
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
                  {monthlyFilterData.map(item => (
                    <MenuItem
                      key={item.month}
                      value={item.monthNumber}
                      sx={menuStyle}
                    >
                      <Typography sx={{ ...menuText }}>{item.month}</Typography>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl
                sx={{
                  m: 0,
                  color: "white",
                  border: "none",
                }}
              >
                <Select
                  value={currentYear}
                  onChange={handleWeeklyYearFilterChange}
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
                  {yearMonthArr?.map((item: any) => (
                    <MenuItem key={item} value={item} sx={menuStyle}>
                      <Typography sx={menuText}>{item}</Typography>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </>
          )}
          {viewType === "weeklyCompetition" && (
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
                  value={currentMonth}
                  onChange={handleWeeklyMonthFilterChange}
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
                  {monthArr.map((item: any) => (
                    <MenuItem key={item} value={item} sx={menuStyle}>
                      <Typography sx={menuText}>{item}</Typography>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl
                sx={{
                  m: 0,
                  color: "white",
                  border: "none",
                }}
              >
                <Select
                  value={currentYear}
                  onChange={handleWeeklyYearFilterChange}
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
                  {yearArr?.map((item: any) => (
                    <MenuItem key={item} value={item} sx={menuStyle}>
                      <Typography sx={menuText}>{item}</Typography>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </>
          )}
          <FilterDropDown
            onFilterSelect={handleFilterSelect}
            onGenderSelect={handleGenderSelect}
            showMaxFilter={viewType === "monthlyCompetition" ? true : false}
          />
        </Box>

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
          <DataGridTable
            rows={userDetails}
            rowHeight={66}
            columns={headersMapping[viewType]}
            currentPage={currentPage}
            pageSize={itemsPerPage}
            rowCount={totalItems}
            onFilterModelChange={onFilterChange}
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

export default Grassroot;
