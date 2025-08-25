/** @format */

import { Box } from "@mui/material";
import React from "react";
import ClipLoader from "react-spinners/ClipLoader";

const Loader: React.FC = () => {
  return (
    <Box
      className='loader'
      display='flex'
      justifyContent='center'
      alignItems='center'
      height='100vh'
    >
      <ClipLoader size={50} color={"#123abc"} loading={true} />
    </Box>
  );
};

export default Loader;
