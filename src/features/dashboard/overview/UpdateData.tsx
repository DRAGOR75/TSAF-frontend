/**
 * eslint-disable @typescript-eslint/no-unused-vars
 *
 * @format
 */

/** @format */

import { Button, Typography } from "@mui/material";
import { Box } from "@mui/system";
import excel from "/assets/images/excel.png";
import UploadModal from "../../../common/UploadModel";
import { useEffect, useState } from "react";
import { getFileReq } from "./services/http";
import { DashboardDetails } from "../types";
import { uploadFileReq } from "../academy/service/http";
import { useNavigate } from "react-router-dom";

export const UpdateData = () => {
  const [open, setOpen] = useState(false);
  const [fileUpload, setFileUpload] = useState<boolean>(false);
  const [fileData, setFileData] = useState<any[]>([]);
  const navigate = useNavigate();
  const handleFileUpload = async (data: any) => {
    try {
      setFileUpload(true);
      const fileData = new FormData();
      fileData.set("file", data);
      const fileUploadRes = await uploadFileReq(fileData);

      setFileUpload(false);
      setOpen(false);
      if (fileUploadRes) {
        navigate("/academy");
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleOpen = () => {
    setFileUpload(false);
    setOpen(true);
  };
  const fetchFileDataList = async () => {
    try {
      const fileDataList: DashboardDetails[] = await getFileReq({});

      const fileList = fileDataList?.map((val: DashboardDetails) => {
        let fileName = val?.filePath?.split("/").pop() || "No file name";

        fileName = fileName
          .replace(/^\d+_/, "")
          .replace(/%20/g, " ")
          .replace(/\.[^/.]+$/, "");

        const createdAtDate = val?.createdAt
          ? new Date(val?.createdAt)
          : undefined;

        const formattedDate = createdAtDate
          ? createdAtDate.toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          : "Unknown Date";

        const time = createdAtDate
          ? createdAtDate.toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            })
          : "Unknown Time";

        return {
          fileName: fileName,
          date: formattedDate,
          time: time,
        };
      });
      setFileData(
        [...fileList].sort(
          (a: any, b: any) =>
            new Date(b.date).getTime() - new Date(a.date).getTime()
        )
      );

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchFileDataList();
  }, []);
  return (
    <>
      <Box
        sx={{
          bgcolor: "rgba(250, 255, 239, 1)",
          borderRadius: 5,
          height: "auto",
          maxHeight: "266px",
          border: "1px solid rgb(0,0,0,0.1)",
          boxShadow: "0px 0px 10px 1px rgb(0,0,0,0.1)",
          overflow: "hidden",
        }}
      >
        <Box
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Typography ml={2} fontSize={"22px"} fontWeight={600}>
            Data Ingestion Log
          </Typography>
          <Button
            sx={{
              display: "flex",
              marginLeft: "auto",
              bgcolor: "green",
              color: "white",
              marginTop: "20px",
              padding: "10px",
              fontWeight: "600",
              borderRadius: "10px",
              marginRight: "10px",

              "&:hover": {
                bgcolor: "darkgreen",
                color: "lightgray",
                transform: "scale(1.05)",
              },
            }}
            onClick={handleOpen}
          >
            Upload Now
          </Button>
        </Box>
        <Box
          sx={{
            height: "200px",
            maxHeight: "260px",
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
          {fileData?.map((item: any) => (
            <Box
              key={item}
              display={"flex"}
              justifyContent={"space-around"}
              alignItems={"center"}
              width={"100%"}
              borderBottom={"1px solid rgb(0,0,0,0.1)"}
              sx={{ padding: "6px 10px 10px 10px" }}
              fontSize={"16px"}
            >
              <Box
                sx={{
                  borderRadius: "50px",
                  height: "40px",
                  width: "40px",
                  bgcolor: "rgba(236, 244, 255, 1)",
                  padding: "10px",
                  marginTop: "8px",
                }}
              >
                <img
                  src={excel}
                  alt="excelimage"
                  height={"100%"}
                  width={"100%"}
                />
              </Box>

              <Typography
                variant="body1"
                sx={{
                  width: "25%",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {item.fileName}
              </Typography>
              <Typography>{item.date}</Typography>
              <Typography>{item.time}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
      <UploadModal
        open={open}
        onClose={() => setOpen(false)}
        onFileUpload={handleFileUpload}
        isUpload={fileUpload}
      />
    </>
  );
};
