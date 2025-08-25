/** @format */

import { Avatar, Box, Typography } from "@mui/material";
import CountUp from "react-countup";
import { stringAvatar } from "../../../utils";
import { motion } from "framer-motion";
interface RankingCardProps {
  rank: number;
  user: string;
  score: number;
  rankColor: string;
  borderColor: string;
  name: string;
  category: any;
  animateScale: any;
  height: any;
}

const RankingCard: React.FC<RankingCardProps> = ({
  rank,
  user,
  score,
  rankColor,
  borderColor,
  name,
  category,
  animateScale,
  height,
}) => {
  return (
    <Box
      sx={{
        width: "100%",
        height: height,
        backgroundColor: rankColor,
        borderRadius:
          rank === 1
            ? "50px 50px 0px 0px"
            : rank === 2
            ? "15px 0px 0px 15px"
            : "0px 15px 15px 0px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: "10px",
        position: "relative",
      }}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{
          scale: animateScale ? 1 : 0,
        }}
        transition={{
          duration: height / 170,
          delay: 0,
          ease: "linear",
          type: "spring",
        }}
      >
        {" "}
        <Box position={"relative"} width={"100px"}>
          <Box
            position="absolute"
            height="100px"
            width="100px"
            borderRadius="100px"
            top={rank === 1 ? "-100px" : "-80px"}
            overflow="hidden"
            border={`4px solid ${borderColor}`}
          >
            {user ? (
              <Avatar
                src={user}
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
                {...stringAvatar(name)}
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
          </Box>
          <Box
            sx={{
              position: "absolute",
              top: rank === 1 ? "-20px" : "0px",
              left: "50%",
              transform: "translateX(-50%) rotate(45deg)",
              width: "30px",
              height: "30px",
              backgroundColor: borderColor,
              borderRadius: "5px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                transform: "rotate(-45deg)",
                fontSize: "12px",
                color: "white",
                fontWeight: "bold",
              }}
            >
              {rank}
            </Typography>
          </Box>
        </Box>
      </motion.div>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          flexWrap: "wrap",
          textAlign: "center",
          marginTop: "30px",
        }}
      >
        <Typography
          variant="body1"
          color={"white"}
          fontWeight={"800"}
          width={"95%"}
          lineHeight={1.2}
          mt={1}
          fontSize={"18px"}
        >
          {name}
        </Typography>
        <Typography
          variant="h6"
          fontWeight={"800"}
          color={borderColor}
          mt={0.5}
        >
          {String(score).includes("/") ? (
            <>
              <CountUp end={Number(String(score).split("/")[0])} />
              <span>/</span>
              <CountUp end={Number(String(score).split("/")[1])} />
            </>
          ) : (
            <CountUp end={score} />
          )}
        </Typography>
        <Typography variant="body1" fontWeight={"500"} color={"white"}>
          {category}
        </Typography>
      </Box>
    </Box>
  );
};

export default RankingCard;
