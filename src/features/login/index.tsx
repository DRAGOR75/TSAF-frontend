/** @format */

import { useEffect, useState } from "react";
import { Box } from "@mui/system";

import {
  Button,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import {
  Lock as LockIcon,
  Person,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
} from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";

import loginbg from "/assets/images/loginbg.jpg";
import sport from "/assets/images/loginpage.jpg";
import logo from "/assets/images/sport.png";
import { inputStyle } from "../../common/Style";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../hooks/AuthContext";
import { loginReq } from "./service";

// Define the shape of form values
interface FormValues {
  userName: string;
  password: string;
}

const validationSchema = Yup.object({
  userName: Yup.string().required("Username Required"),
  password: Yup.string().required("Password Required"),
});

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();
  const { setRole, setLogin, setLoginDetail, isLogin } = useAuthContext();

  const handleLogin = async (values: FormValues) => {
    try {
      const loginRes: any = await loginReq(values);

      // Update the login details state first
      setLoginDetail({
        userName: loginRes?.userName,
        id: loginRes?.id,
        role: loginRes?.role,
      });

      // Set the role based on the updated loginDetails or directly from the response
      setRole(loginRes?.role);

      // Store the access token in localStorage
      localStorage.setItem("access_token", loginRes?.accessToken);

      // Set the login state to true since the user is now logged in
      setLogin(true);

      // Navigate to the home page or a specific route based on the role

      navigate("/");

      // Add role-based logic here if necessary
    } catch (error: any | { message: string }) {
      setServerError(error.message);
    }
  };
  const formik = useFormik({
    initialValues: {
      userName: "",
      password: "",
    },
    validationSchema,
    onSubmit: handleLogin,
  });

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        formik.handleSubmit();
      }
    };

    document.addEventListener("keypress", handleKeyPress);

    return () => {
      document.removeEventListener("keypress", handleKeyPress);
    };
  }, []);
  useEffect(() => {
    const isLoginCheck = localStorage.getItem("isLogin");
    if (isLoginCheck) {
      navigate("/");
    }
  }, [isLogin]); 

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        backgroundImage: `url(${loginbg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      <Box
        sx={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          width: "100%",
          border: "none",

          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",

            backgroundColor: "rgba(0,0,0,0.8)",
            zIndex: 1,
          },
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "80%",
            maxWidth: "500px",
            height: "auto",
            bgcolor: "white",
            borderRadius: "30px",
            boxShadow: 3,
            mx: "auto",
            overflow: "hidden",
            zIndex: 1,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "10vh",
              bgcolor: "white",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: "65px",
                background:
                  "linear-gradient(to top, rgba(41, 169, 162, 1) 0%, rgba(41, 169, 162, 0.8) 30%, rgba(41, 169, 162, 0.6) 50%, rgba(41, 169, 162, 0.3) 70%, rgba(255, 255, 255, 1) 100%)",
                width: "80px",
                height: "80px",
                borderRadius: "50%",
              }}
            >
              <img
                src={logo}
                alt="Logo"
                style={{ width: "80px", height: "auto" }}
              />
            </Box>
          </Box>
          <Box
            sx={{
              padding: "40px 80px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "5px",
            }}
          >
            <Typography
              variant="h4"
              sx={{
                mb: 1,
                fontWeight: "700",
                fontFamily: "'Inter'",
                color: "rgba(21, 29, 72, 1)",
              }}
            >
              Login
            </Typography>
            <Typography
              variant="body1"
              sx={{
                mb: 2,
                textAlign: "center",
                fontFamily: "'Inter'",
              }}
            >
              Join the Champions of Tomorrow
            </Typography>

            <form>
              <TextField
                variant="outlined"
                placeholder="Username"
                fullWidth
                sx={inputStyle}
                {...formik.getFieldProps("userName")}
                error={
                  formik.touched.userName && Boolean(formik.errors.userName)
                }
                helperText={formik.touched.userName && formik.errors.userName}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                variant="outlined"
                placeholder="Password"
                type={showPassword ? "text" : "password"}
                fullWidth
                sx={inputStyle}
                {...formik.getFieldProps("password")}
                error={
                  formik.touched.password && Boolean(formik.errors.password)
                }
                helperText={formik.touched.password && formik.errors.password}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        edge="end"
                        onClick={() => setShowPassword((prev) => !prev)}
                        sx={{ p: 1, mr: "1px" }}
                      >
                        {showPassword ? (
                          <VisibilityOffIcon />
                        ) : (
                          <VisibilityIcon />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <Button
                type="button"
                onClick={() => formik.handleSubmit()}
                variant="contained"
                sx={{
                  backgroundColor: "rgba(41, 169, 162, 1)",
                  color: "white",
                  width: "100%",
                  borderRadius: "15px",
                  fontWeight: "550",
                  py: 1.5,
                  mt: 1,
                  "&:hover": {
                    backgroundColor: "rgba(41, 169, 162, 0.8)",
                  },
                }}
              >
                Login
              </Button>
            </form>
            {serverError !== "" && (
              <Box
                sx={{
                  display: "flex",
                  width: "100%",
                  marginTop: "1rem",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Typography style={{ color: "red" }}>{serverError}</Typography>
              </Box>
            )}
          </Box>
          <Box
            sx={{
              width: "100%",
              height: "300px",
              display: "flex",
              justifyContent: "center",
              border: "none",
              background:
                "linear-gradient(to top, rgba(41, 169, 162, 1) 0%, rgba(41, 169, 162, 0.8) 30%, rgba(41, 169, 162, 0.6) 50%, rgba(41, 169, 162, 0.3) 70%, rgba(255, 255, 255, 1) 100%)",
              position: "relative",
            }}
          >
            <img
              src={sport}
              alt="Full Width SVG"
              style={{ width: "100%", height: "auto" }}
            />
          </Box>
        </Box>
      </Box>
      <Box>
        <Button
          type="button"
          onClick={() => navigate("/")}
          variant="contained"
          sx={{
            position: "absolute",
            top: "20px",
            right: "20px",
            zIndex: 5,
            backgroundColor: "rgba(41, 169, 162, 1)",
            color: "white",
            borderRadius: "15px",
            fontWeight: "550",
            py: 1.5,
            "&:hover": {
              backgroundColor: "rgba(41, 169, 162, 0.8)",
            },
          }}
        >
          Back Dashboard
        </Button>
      </Box>
    </Box>
  );
};

export default Login;
