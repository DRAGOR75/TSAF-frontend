/** @format */

import { API_CONFIG } from "../../../constant";
import axios from "../../../httpService";

export const getAwardsListReq = async (query: any) => {
  try {
    const res = await axios.get(`${API_CONFIG.path.awardsList}`, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getAwardsYearsReq = async (query: any = {}) => {
  try {
    const res = await axios.get(`${API_CONFIG.path.awardsYear}`, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getWeeklyCompetitionReq = async (id: any, query: any = {}) => {
  try {
    const res = await axios.get(
      `${API_CONFIG.path.weeklyCompetition}/${id}`,
      query
    );
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getMonthlyCompetitionReq = async (id: any, query: any = {}) => {
  try {
    const res = await axios.get(
      `${API_CONFIG.path.monthlyCompetition}/${id}`,
      query
    );
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getAthleteBodyCompositionReq = async (id: any) => {
  try {
    const res = await axios.get(
      `${API_CONFIG.path.athleteBodyComposition}/${id}`
    );
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getAthleteNutritionCommentsReq = async (id: any) => {
  try {
    const res = await axios.get(
      `${API_CONFIG.path.athleteNutritionComments}/${id}`
    );
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};

export const getAwardsDataReq = async (query: any) => {
  try {
    const res = await axios.get(
      `${API_CONFIG.path.awardsData}/${query?.athleteId}`,
      query
    );
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};

export const getFoodDataReq = async () => {
  try {
    const res = await axios.get(API_CONFIG.path.foodList);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
