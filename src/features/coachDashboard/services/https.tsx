/** @format */

import { API_CONFIG } from "../../../constant";
import axios from "../../../httpService";

export const getAthletePersonalDetailReq = async (id: any) => {
  try {
    const res = await axios.get(
      `${API_CONFIG.path.athletepersonalDetail}/${id}`
    );
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
//MonthlyTrends api
export const getAthleteMonthlyTrendsReq = async (query: any, id: any) => {
  try {
    const res = await axios.get(
      `${API_CONFIG.path.athleteMonthlyTrends}/${id}`,
      query
    );
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
//WeeklyTrends api
export const getAthleteWeeklyTrendsReq = async (query: any, id: any) => {
  try {
    const res = await axios.get(
      `${API_CONFIG.path.athleteWeeklyTrends}/${id}`,
      query
    );
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
//record api list
export const getAthleteLeaguesReq = async (id: any, query: any) => {
  try {
    const res = await axios.get(
      `${API_CONFIG.path.athleteLeagues}/${id}`,
      query
    );
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
//medal list
export const getTotalMedalReq = async (id: any, query: any) => {
  try {
    const res = await axios.get(
      `${API_CONFIG.path.athleteTotalMedals}/${id}`,
      query
    );
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
//RankDetails Api
export const getAthleteRankReq = async (id: any) => {
  try {
    const res = await axios.get(`${API_CONFIG.path.athleteRank}/${id}`);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
//AthleteAttdanceReq
export const getAthleteAttdanceReq = async (query: any, id: any) => {
  try {
    const res = await axios.get(
      `${API_CONFIG.path.athleteAttdance}/${id}`,
      query
    );
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
//get process grassroot details
export const getAthleteProcessReq = async (query: any, id: any) => {
  try {
    const res = await axios.get(
      `${API_CONFIG.path.athleteProcess}/${id}`,
      query
    );
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
//get process academy details
export const getAcademyProcessReq = async (id: any, year: any) => {
  try {
    const res = await axios.get(
      `${API_CONFIG.path.athleteMonthlyProcess}/${id}`,
      { year }
    );
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
//get athlete
export const getAthleteListReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.athleteList, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
