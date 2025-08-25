/** @format */

import React, { useState } from "react";
import {
  Dialog,
  DialogActions,
  DialogTitle,
  Box,
  Button,
  TextField,
  IconButton,
  InputAdornment,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { resetPasswordReq } from "../features/services/https"; // Ensure this path is correct

interface PasswordModalProps {
  open: boolean;
  onClose: () => void;
}

const PasswordModal: React.FC<PasswordModalProps> = ({ open, onClose }) => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>("");

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
    setValidationError("");
  };

  const handleSetPassword = async () => {
    if (password.trim() === "") {
      setValidationError("Password is required");
      return;
    }

    try {
      const response = await resetPasswordReq({ newPassword: password });
      if (response) {
        setPassword("");
        onClose();
      }
 
    } catch (error: any) {
      setServerError(error.message);
      console.error("Error resetting password:", error);
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };
  const handleClose = () => {
    setValidationError("");
    onClose();
  };
  return (
    <Dialog open={open} onClose={handleClose} maxWidth='xs' fullWidth>
      <DialogTitle>Enter New Password</DialogTitle>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          mt: 2,
          ml: 3,
          mr: 3,
          mb: 2,
        }}
      >
        <TextField
          id='outlined-password-input'
          label='Password'
          type={showPassword ? "text" : "password"}
          fullWidth
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "20px",
              backgroundColor: "white",
              "&:hover fieldset": {
                borderColor: validationError ? "red" : "rgba(41, 169, 162, 1)",
              },
              "&.Mui-focused fieldset": {
                borderColor: validationError ? "red" : "rgba(41, 169, 162, 1)",
              },
              "& input:-internal-autofill-selected": {
                backgroundColor: "red !important",
                color: "inherit !important",
              },
            },
            "& .MuiInputLabel-root.Mui-focused": {
              color: validationError ? "red" : "rgba(41, 169, 162, 1)",
            },
            "& .MuiFormHelperText-root": {
              color: "red",
            },
            "& .MuiInputBase-root": {
              borderColor: validationError ? "red" : "rgba(41, 169, 162, 1)",
            },
          }}
          autoComplete='current-password'
          value={password}
          onChange={handlePasswordChange}
          error={Boolean(validationError)}
          helperText={validationError || serverError}
          InputProps={{
            endAdornment: (
              <InputAdornment position='end'>
                <IconButton
                  aria-label='toggle password visibility'
                  onClick={handleClickShowPassword}
                  edge='end'
                >
                  {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <DialogActions sx={{ mb: 1 }}>
        <Button onClick={onClose} sx={{ color: "rgba(41, 169, 162, 1)" }}>
          Cancel
        </Button>
        <Button
          onClick={handleSetPassword}
          variant='contained'
          sx={{
            backgroundColor: "rgba(41, 169, 162, 1)",
            color: "white",
            "&:hover": {
              backgroundColor: "rgba(41, 169, 162, 0.8)",
            },
          }}
        >
          Set Password
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PasswordModal;
