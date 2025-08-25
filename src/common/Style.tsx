import { SxProps } from "@mui/material";

export const tabStyles: SxProps = {
  color: "rgb(0,0,0,0.5)",
  bgcolor: "transparent",
  borderRadius: 9,
  textTransform: "none",
  fontWeight: "600",
  fontSize: "15px",
  transition: "background-color 0.3s ease, color 0.3s ease",
  "&.Mui-selected": {
    bgcolor: "rgba(41, 169, 162, 1)",
    color: "white",
  },
};
export const searchStyle = {
  mb: 0,
  height: "100%",
  width: "100%",
  ".MuiTextField-root": {
    height: "100%",
    width: "100%",
  },
  "& .MuiOutlinedInput-root": {
    borderRadius: "50px",
    backgroundColor: "white",
    transition: "all 0.5s ease-in-out",

    "&:hover fieldset": {
      borderColor: "rgba(41, 169, 162, 1)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "rgba(41, 169, 162, 1)",
    },

    "& input:-internal-autofill-selected": {
      backgroundColor: "red !important",
      color: "inherit !important",
    },
  },
};

export const selectStyle = {
  background: "#29A9A2",
  color: "white",
  height: "fit-content",
  width: "auto",
  minWidth: 0,
  maxWidth: "100%",
  flex: "0 1 auto", // Allow shrinking but not growing
  borderRadius: {
    xs: "1.5625rem", // 25px on mobile
    sm: "2.1875rem", // 35px on tablet
    md: "2.5rem", // 40px on laptop
    xl: "3.125rem", // 50px on desktop
  },
  m: {
    xs: 0.5, // 8px on mobile
    sm: 0.625, // 10px on tablet
    md: 0, // 12px on laptop
    xl: 1, // 16px on desktop
  },
  border: "none",
  textAlign: "center",
  letterSpacing: {
    xs: "0.0625rem", // 1px
    sm: "0.0625rem", // 1px
    md: "0.0625rem", // 1px
    xl: "0.0625rem", // 1px
  },
  paddingRight: "0rem",
  "& .MuiSelect-select": {
    // paddingRight: "10px !important",
    padding: "0.35rem 0.75rem",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    minWidth: 0,
  },

  "&:hover": {
    backgroundColor: "#29A9A2",
  },

  "&:focus": {
    backgroundColor: "#29A9A2",
  },

  "& .MuiOutlinedInput-notchedOutline": {
    border: "none",
  },
  "& .MuiTypography-root": {
    paddingRight: "0.75rem",
  },

  "& .MuiSelect-icon": {
    color: "white",
    marginRight: {
      xs: "0.5rem", // 8px on mobile
      sm: "0.5625rem", // 9px on tablet
      md: "0.625rem", // 10px on laptop
      lg: "0.625rem", // 10px on desktop
    },
    fontSize: {
      xs: "1.5rem", // 24px on mobile
      sm: "1.625rem", // 26px on tablet
      md: "1.75rem", // 28px on laptop
      lg: "1.875rem", // 30px on desktop
    },
  },
};

export const menuStyle = {
  padding: {
    xs: "0.5rem", // 8px on mobile
    sm: "0.5625rem", // 9px on tablet
    md: "0.625rem", // 10px on laptop
    lg: "0.625rem", // 10px on desktop
  },
  width: "100%",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  "&.Mui-selected": {
    backgroundColor: "#29A9A2 !important",
    color: "white",
  },
  "&.Mui-selected:hover": {
    backgroundColor: "#29A9A2",
    color: "white",
  },
};

export const menuText = {
  width: "100%",
  textAlign: "center",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  fontSize: {
    xs: "0.875rem", // 14px on mobile
    sm: "0.9375rem", // 15px on tablet
    md: "0.9375rem", // 15px on laptop
    lg: "1rem", // 16px on desktop
  },
};

export const menuProps = {
  PaperProps: {
    sx: {
      borderRadius: {
        xs: "0.375rem", // 6px on mobile
        sm: "0.4375rem", // 7px on tablet
        md: "0.5rem", // 8px on laptop
        lg: "0.5rem", // 8px on desktop
      },
      mt: {
        xs: 0.5, // 8px on mobile
        sm: 0.625, // 10px on tablet
        md: 0.75, // 12px on laptop
        lg: 1, // 16px on desktop
      },
      padding: "0rem",
      minWidth: "0rem",
      "& .MuiList-root": {
        paddingTop: "0rem",
        paddingBottom: "0rem",
      },
      maxHeight: {
        xs: "15.625rem", // 250px on mobile
        sm: "16.25rem", // 260px on tablet
        md: "16.875rem", // 270px on laptop
        lg: "17.1875rem", // 275px on desktop
      },
      overflowY: "auto",
      "&::-webkit-scrollbar": {
        width: "0.3125rem", // 5px
      },
      "&::-webkit-scrollbar-thumb": {
        backgroundColor: "#29A9A2",
        borderRadius: "0.625rem", // 10px
      },
      "&::-webkit-scrollbar-thumb:hover": {
        backgroundColor: "#29A9A2",
      },
    },
  },
};

export const inputStyle = {
  mb: 2,

  "& .MuiOutlinedInput-root": {
    borderRadius: "20px",
    backgroundColor: "white",

    "&:hover fieldset": {
      borderColor: "rgba(41, 169, 162, 1)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "rgba(41, 169, 162, 1)",
    },

    "& input:-internal-autofill-selected": {
      appearance: "menulist-button",
      backgroundImage: "none !important",
      backgroundColor: "red !important",
      color: "fieldtext !important",
    },
  },
};

export const ulStyle = {
  listStyleType: "none",
  padding: 0,
  margin: 0,
};

export const liStyle = {
  cursor: "pointer",
  textAlign: "center",
  color: "#333",
  padding: "10px 20px",
  gap: "15px",
  minWidth: "160px",

  "&:hover": {
    color: "white",
    backgroundColor: "#29A9A2",
  },
};
// styles.js or styles.ts
export const paperStyle = {
  "& .MuiList-root": {
    paddingTop: "0px",
    paddingBottom: "0px",
  },
};
