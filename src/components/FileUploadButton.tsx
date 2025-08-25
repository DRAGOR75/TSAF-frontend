/** @format */

import { useState } from "react";

import UploadModal from "../common/UploadModel";
import { Add } from "@mui/icons-material";
import { ReusableButton } from "../common/Button";
import { uploadFileReq } from "../features/dashboard/academy/service/http";

const FileUploadButton = () => {
  const [fileUpload, setFileUpload] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);

  const handleFileUpload = async (data: any) => {
    try {
      setFileUpload(true);
      const fileData = new FormData();
      fileData.set("file", data);
      const fileUploadRes = await uploadFileReq(fileData);

      setFileUpload(false);
      setOpen(false);
      if (fileUploadRes) {
        // navigate("/academy");
      }
    } catch (error) {
      console.log(error);
      setOpen(false);
    }
  };

  const handleOpen = () => {
    setFileUpload(false);
    setOpen(true);
  };

  return (
    <>
      <ReusableButton
        icon={<Add sx={{ marginLeft: "10px" }} />}
        sx={{
          background: open ? "#29A9A2" : "#3F3F3F",
          color: "white",
          height: "50px",
          width: "50px",
          borderRadius: "50px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          "&:hover": {
            backgroundColor: "#3F3F3F",
          },
        }}
        onClick={handleOpen}
      />

      <UploadModal
        open={open}
        onClose={() => setOpen(false)}
        onFileUpload={handleFileUpload}
        isUpload={fileUpload}
      />
    </>
  );
};

export default FileUploadButton;
