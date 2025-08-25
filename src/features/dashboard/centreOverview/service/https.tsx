/** @format */

import { API_CONFIG } from "../../../../constant";
import axios from "../../../../httpService";

export const getCentreAttendanceReq = async (month: any, year: any) => {
  try {
    const url = `${API_CONFIG.path.centreAttendance}/${month}/${year}`;
    const res = await axios.get(url);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getAllWeeklyCentreReq = async () => {
  try {
    const url = `${API_CONFIG.path.weeklyCentre}`;
    const res = await axios.get(url);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getCentreWeeklyRadarReq = async (query: any, body: any) => {
  try {
    const url = `${API_CONFIG.path.centreWeeklyRadar}`;
    const res = await axios.post(url, body, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getTopTenCenterReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.topTenCenter, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getLeagueYearReq = async () => {
  try {
    const res = await axios.get(API_CONFIG.path.leagueYear, {});
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getAllCentreReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.allCentre, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getAllCentreFRomWeeklyCompReq = async () => {
  try {
    const res = await axios.get(API_CONFIG.path.allCentreFromWeeklyComp);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getAllCentreFromMonthlyCompReq = async () => {
  try {
    const res = await axios.get(API_CONFIG.path.monthlyCentre);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getyearAndMonthFilterFromMonthlyComp = async () => {
  try {
    const res = await axios.get(API_CONFIG.path.monthlyMonthAndYearFilter);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getCentreAwardsReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.centerAwards, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getSportAttdanceReq = async (session: string) => {
  try {
    const url = `${API_CONFIG.path.sportsAttendance}/${session}`;
    const res = await axios.get(url);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getWeeklyTrendsByCentreReq = async (centre: string) => {
  try {
    const url = `${API_CONFIG.path.weeklyTrendsByCentre}/${centre}`;
    const res = await axios.get(url);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getMonthlyTrendsByCentreReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.MonthlyTrendsByCentre, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
