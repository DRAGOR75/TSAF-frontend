/** @format */

import React from "react";
import { Button } from "@mui/material";


interface ReusableButtonProps {
  icon?: React.ReactNode;
  endIcon?: React.ReactNode;
  text?: string;
  variant?: "contained" | "outlined" | "text";
  onClick?: any;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  sx: any;
}

export const ReusableButton: React.FC<ReusableButtonProps> = ({
  icon,
  endIcon,
  text,
  variant = "text",
  onClick,
  onMouseEnter,
  onMouseLeave,
  sx,
}) => {
  return (
    <Button
      startIcon={icon}
      endIcon={endIcon}
      variant={variant}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      sx={{ ...sx, textTransform: "capitalize" }}
    >
      {text}
    </Button>
  );
};
