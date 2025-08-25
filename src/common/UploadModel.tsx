/** @format */

import { useEffect, useState, useCallback } from "react";
import {
  Box,
  Modal,
  Typography,
  IconButton,
  Button,
  LinearProgress,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { Close } from "@mui/icons-material";
import excel from "/assets/images/excel.png";
import { useDropzone } from "react-dropzone";

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
  onFileUpload: (data: File | null) => void;
  isUpload?: boolean;
}

const UploadModal: React.FC<UploadModalProps> = ({
  open,
  onClose,
  onFileUpload,
  isUpload,
}) => {
  const [fileName, setFileName] = useState<string>("");
  const [selectFile, setSelectFile] = useState<boolean>(false);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const uploadedFile = acceptedFiles[0];
      setFileName(uploadedFile.name);
      setFile(uploadedFile);
      setSelectFile(true);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [],
      "application/vnd.ms-excel": [],
    },
  });

  const clearFile = () => {
    setFileName("");
    setFile(null);
    setSelectFile(false);
  };

  const handleOnClose = () => {
    setFileName("");
    setSelectFile(false);
    onClose();
  };

  useEffect(() => {
    if (isUpload) {
      const timer = setInterval(() => {
        setProgress(oldProgress => {
          if (oldProgress === 80) {
            return 95;
          }
          const diff = Math.random() * 10;
          return Math.min(oldProgress + diff, 95);
        });
      }, 500);

      return () => {
        clearInterval(timer);
      };
    }
  }, [isUpload]);

  return (
    <Modal open={open} onClose={isUpload ? undefined : handleOnClose}>
      {isUpload ? (
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 600,
            borderRadius: "20px",
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 8,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <IconButton
            sx={{ backgroundColor: "#F5F9FF", width: 100, height: 100, mb: 3 }}
          >
            <img
              src={excel}
              alt="excel image"
              height={"100%"}
              width={"100%"}
              style={{ padding: "10px" }}
            />
          </IconButton>
          <Typography variant="h6" color="black" fontWeight={550}>
            {fileName}
          </Typography>
          <Box sx={{ width: "100%", mt: "20px" }}>
            <LinearProgress
              color="success"
              variant="determinate"
              value={progress}
            />
          </Box>
          <Typography variant="h6" color="black" fontWeight={550} mt={2}>
            Uploading ...
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 600,
            borderRadius: "20px",
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 8,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <IconButton
            sx={{
              backgroundColor: "#29A9A2",
              color: "white",
              width: 60,
              height: 60,
              mb: 3,
            }}
          >
            <CloudUploadIcon />
          </IconButton>
          <Typography variant="h5" component="h2" sx={{ mb: 2 }}>
            Upload Your Excel Sheet
          </Typography>
          {selectFile ? (
            <>
              <Typography variant="body1" color="black" fontWeight={550}>
                {fileName}
                <IconButton sx={{ ml: "10px" }} onClick={clearFile}>
                  <Close />
                </IconButton>
              </Typography>
              <Button
                onClick={() => onFileUpload(file)}
                sx={{
                  color: "white",
                  background: "green",
                  padding: "15px 20px",
                  fontWeight: "600",
                  borderRadius: "10px",
                  mt: "10px",
                  fontSize: "15px",
                }}
                disabled={!selectFile}
              >
                Upload
              </Button>
            </>
          ) : (
            <Box
              {...getRootProps()}
              sx={{
                border: "2px dashed #29A9A2",
                borderRadius: "8px",
                padding: 3,
                textAlign: "center",
                width: "100%",
                mb: 2,
                mt: 2,
                cursor: "pointer",
              }}
            >
              <input {...getInputProps()} />
              <Typography
                variant="body2"
                color="textSecondary"
                fontWeight={600}
              >
                {isDragActive
                  ? "Drop the file here..."
                  : "Drag & drop an Excel file here, or click to select one"}
              </Typography>
            </Box>
          )}
        </Box>
      )}
    </Modal>
  );
};

export default UploadModal;
