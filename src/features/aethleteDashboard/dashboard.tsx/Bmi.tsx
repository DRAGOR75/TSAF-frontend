/** @format */

import React, { useEffect, useState } from "react";
import { Box, Tab, Tabs, Typography } from "@mui/material";
import BmiImage from "/assets/images/bmi.png";
import { useParams } from "react-router-dom";
import {
  getAthleteBodyCompositionReq,
  getAthleteNutritionCommentsReq,
} from "../services/http";
import TimeCount from "../../../common/TimeCount";

export const BmiBox = () => {
  const [tabValue, setTabValue] = useState<string>("one");
  const [bodyComposition, setBodyComposition] = useState<any>([]);
  const [nutritionComments, setNutritionComments] = useState<string[]>([]);
  const { id } = useParams();

  const handleTabChange = (_event: React.SyntheticEvent, newValue: string) => {
    setTabValue(newValue);
  };

  const fetchAthleteBodyComposition = async () => {
    try {
      if (id) {
        const personalDataList: any[] = await getAthleteBodyCompositionReq(id);
        const bodyCompositionDataList = personalDataList?.map((val: any) => ({
          bmi: val?.bmi || "-",
          supplementation: val?.supplementation || "-",
        }));
        setBodyComposition(bodyCompositionDataList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchAthleteNutritionComments = async () => {
    try {
      if (id) {
        const personalDataList: any[] = await getAthleteNutritionCommentsReq(
          id
        );
        const comments =
          personalDataList?.map((val: any) => val?.comments || "-") || [];
        // Splitting comments by new line character and filtering out any empty strings
        const formattedComments = comments.flatMap((comment) =>
          comment.split("\n").filter(Boolean)
        );
        setNutritionComments(formattedComments);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAthleteBodyComposition();
    fetchAthleteNutritionComments();
  }, [id]);

  return (
    <Box
      height={"490px"}
      bgcolor={"white"}
      padding={1.5}
      borderRadius={5}
      border={"1px solid rgba(0,0,0,0.1)"}
      boxShadow={"0px 0px 10px 1px rgba(0,0,0,0.1)"}
    >
      <Box mb={2}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          textColor="primary"
          indicatorColor="primary"
          aria-label="BMI and Nutrition Tabs"
          variant="fullWidth"
        >
          <Tab
            value="one"
            label="Body Composition"
            sx={{
              fontWeight: tabValue === "one" ? "bold" : "normal",
              color: "rgba(31, 31, 31, 1)",
              padding: "0",
            }}
          />
          <Tab
            value="two"
            label="Nutritionist Comments"
            sx={{
              fontWeight: tabValue === "two" ? "bold" : "normal",
              color: "rgba(31, 31, 31, 1)",
              padding: "0",
            }}
          />
        </Tabs>
      </Box>

      <Box p={1}>
        {tabValue === "one" && (
          <Box>
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height={"220px"}
              width={"100%"}
              mb={2}
              mt={1}
            >
              <img
                src={BmiImage}
                alt="BMI Illustration"
                style={{ height: "100%", width: "auto" }}
              />
            </Box>
            <Box mt={4}>
              <Box>
                <Typography variant="h6" fontWeight={"bold"}>
                  BMI:
                  <TimeCount end={bodyComposition[0]?.bmi} />
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    width: "90%", 
                    maxWidth: "280px", 
                    whiteSpace: "normal",
                    wordBreak: "break-word",
                    overflowWrap: "break-word",
                    textAlign: "left",
                  }}
                >
                  <strong>Supplement</strong>:{" "}
                  {bodyComposition[0]?.supplementation}
                </Typography>
              </Box>
            </Box>
          </Box>
        )}

        {tabValue === "two" && (
          <Box>
            <Typography
              variant="body1"
              display={"flex"}
              flexDirection={"column"}
              gap={2}
              component="ul"
              sx={{ pl: 2, mt: 5 }}
            >
              {nutritionComments.length > 0 ? (
                nutritionComments.map((comment, index) => (
                  <li key={index}>{comment}</li>
                ))
              ) : (
                <li>No comments available</li>
              )}
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};
