/** @format */

import React, { Fragment, useRef, useState } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  Avatar,
  Typography,
  Collapse,
  IconButton,
} from "@mui/material";

import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { KeyboardArrowUp, KeyboardArrowDown } from "@mui/icons-material";
import { uploadImgReq } from "../features/services/https";
import { useNavigate } from "react-router-dom";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { convertStringToNumber, stringAvatar } from "../utils";
interface TableProps {
  headers: { label: string; value: string }[];
  rows: any[];
  showAvatar?: boolean;
  isSubRow?: boolean;
  isShowPagination?: boolean;
  rowsPerPageOptions?: number[];
  rowsPerPage?: number;
  currentPage?: number;
  totalItem?: number;
  handleRowPerPage: (rowIndex: number) => void;
  handleCurrentPage: (rowIndex: number) => void;
  onImageUpload?: (res: any) => void;
}

export const ReusableTable: React.FC<TableProps> = ({
  headers,
  rows,
  rowsPerPageOptions = [5, 10],
  totalItem,
  currentPage,
  handleRowPerPage,
  handleCurrentPage,
  rowsPerPage = 10,
  isSubRow,
  isShowPagination = false,
  onImageUpload,
}) => {
  const [activeRow, setActiveRow] = useState<number | null>(null);
  const [profileId, setProfileId] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleRowClick = (rowIndex: number) => {
    setActiveRow(activeRow === rowIndex ? null : rowIndex);
  };
  const updatedHeaders = isSubRow
    ? [...headers, { label: "", value: "rowClickButton" }]
    : headers;

  const handleChangePage = (
    _event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    handleCurrentPage(Number(newPage));
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    handleRowPerPage(Number(event.target.value) as number);
  };
  const subHeader = [
    { key: "bouldering", label: "Bouldering" },
    { key: "speedTime", label: "Speed time" },
    { key: "leadTime", label: "Lead time" },
    { key: "leadHold", label: "Lead hold" },
    { key: "competition_date", label: "CompetitionDate" },
    { key: "point", label: "Point" },
  ];

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    event.preventDefault();

    const file = event.target.files?.[0];

    if (file) {
      try {
        const fileData = new FormData();
        fileData.set("img", file);
        const fileUploadRes = await uploadImgReq(profileId, fileData);
        await onImageUpload?.(fileUploadRes?.response[0]);
        if (fileUploadRes?.fileUpload) {
          console.log("File uploaded successfully:", fileUploadRes);
        }
      } catch (error) {
        console.error("Error uploading file:", error);
      }
    }
  };

  const triggerFileInput = (id: string, event: React.MouseEvent) => {
    setProfileId(id);

    event.stopPropagation();
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  const navigate = useNavigate();

  const navigatePath = (id: any) => {
    navigate(`/dashboard/athlete/${id}`);
  };
  const detailUI = (row: { [s: string]: unknown } | ArrayLike<unknown>) => (
    <>
      <Box
        sx={{ backgroundColor: "#f9f9f9", borderRadius: "8px" }}
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
        width={"100%"}
      >
        {Object.entries(row).map(([key, val]: any) => {
          const header = subHeader.find(header => header.key === key);

          return header?.key === "leadHold" ? (
            <Box
              display={"flex"}
              justifyContent={"space-between"}
              alignItems={"center"}
            >
              <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                {header?.label}
              </Typography>
              <Typography variant="body1" ml={1}>
                {convertStringToNumber(val)}
              </Typography>
            </Box>
          ) : (
            <Box
              display={"flex"}
              justifyContent={"space-between"}
              alignItems={"center"}
            >
              <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                {header?.label}
              </Typography>
              <Typography variant="body1" ml={1}>
                {val}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </>
  );

  return (
    <Box>
      <TableContainer component={Paper}>
        <Table sx={{ border: "none", boxShadow: "none" }}>
          <TableHead>
            <TableRow>
              {updatedHeaders?.map((header: any, index: number) => (
                <React.Fragment key={index}>
                  <TableCell
                    key={index}
                    sx={{
                      ...header.sxCell,
                      padding: "10px",
                      height: "65px",
                      fontWeight: "bold",
                      fontSize: "17px",
                    }}
                  >
                    {header?.label}
                  </TableCell>
                </React.Fragment>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows?.map((row, rowIndex) => (
              <Fragment key={rowIndex}>
                <TableRow
                  onClick={() => handleRowClick(rowIndex)}
                  sx={{
                    "& > *": {
                      borderBottom:
                        isSubRow && activeRow === rowIndex ? "unset" : "",
                    },
                    cursor: "pointer",
                    borderRadius: "10px",
                    backgroundColor: rowIndex % 2 === 0 ? "#FFFFFF" : "#F5F9FF",
                    "&:hover": {
                      backgroundColor: "rgba(41, 169, 162, 1)",
                      color: "white !important",
                    },
                  }}
                >
                  {updatedHeaders?.map((header: any, i) => {
                    const key = header.value;

                    return (
                      key !== "rowClickButton" && (
                        <TableCell
                          key={i}
                          sx={{
                            ...header.sxCell,
                            maxWidth: "5%",
                            padding: "10px",
                            height: "65px",
                            color: "unset",
                          }}
                        >
                          {header.cellType === "img" ? (
                            <Box
                              sx={{
                                position: "relative",
                                display: "inline-block",
                                width: 50,
                                height: 50,
                                overflow: "hidden",
                              }}
                            >
                              {row?.profileImg !== "" ? (
                                <Avatar
                                  src={row[key]}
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
                                  {...stringAvatar(row.athleteName)}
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
                                onClick={e => triggerFileInput(row.id, e)}
                              >
                                <CameraAltIcon sx={{ fontSize: "15px" }} />
                              </Box>
                              <input
                                type="file"
                                accept="image/*"
                                style={{ display: "none" }}
                                ref={fileInputRef}
                                onChange={e => handleFileChange(e)}
                              />
                            </Box>
                          ) : header.cellType === "action" ? (
                            <>
                              <IconButton
                                sx={{ width: "40px", height: "40px" }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: "20px",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                  }}
                                  onClick={() => {
                                    navigatePath(row.id);
                                  }}
                                >
                                  <VisibilityIcon />
                                </Typography>
                              </IconButton>
                            </>
                          ) : header.value === "point" ? (
                            convertStringToNumber(row[key])
                          ) : (
                            row[key]
                          )}
                        </TableCell>
                      )
                    );
                  })}
                  {isSubRow && (
                    <TableCell
                      sx={{ cursor: "pointer", width: 15 }}
                      onClick={() => handleRowClick(rowIndex)}
                    >
                      {isSubRow && activeRow === rowIndex ? (
                        <KeyboardArrowUp />
                      ) : (
                        <KeyboardArrowDown />
                      )}
                    </TableCell>
                  )}
                </TableRow>

                {isSubRow && (
                  <TableRow>
                    <TableCell
                      style={{ paddingBottom: 0, paddingTop: 0 }}
                      colSpan={100}
                    >
                      <Collapse
                        in={activeRow === rowIndex}
                        timeout="auto"
                        orientation="vertical"
                      >
                        <Box sx={{ margin: 3 }}>
                          <Box
                            sx={{
                              padding: 2,
                              backgroundColor: "#f9f9f9",
                              border: "1px solid #ddd",
                            }}
                          >
                            {detailUI(row?.details)}
                          </Box>
                        </Box>
                      </Collapse>
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            ))}

            {isShowPagination && (
              <TableRow>
                <TableCell colSpan={headers.length} align="right">
                  <Box display="flex" justifyContent="flex-end" width="100%">
                    <TablePagination
                      rowsPerPageOptions={rowsPerPageOptions}
                      component="div"
                      count={totalItem || 1}
                      rowsPerPage={rowsPerPage}
                      page={currentPage || 0}
                      onPageChange={handleChangePage}
                      onRowsPerPageChange={handleChangeRowsPerPage}
                    />
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
