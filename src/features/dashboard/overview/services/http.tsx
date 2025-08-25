/** @format */

import { API_CONFIG } from "../../../../constant";
import axios from "../../../../httpService";
export const getLeaderBoardReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.leaderBoard, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getWeekFilterReq = async () => {
  try {
    const res = await axios.get(API_CONFIG.path.weekFilterList);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getWeeklyTrendsReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.weeklyTrends, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getTopCoachReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.topCoaches, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getTopAthleteReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.topAthlete, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getAthletePerformanceGraphReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.athletePerformanceGraph, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getAthletePerformanceFilterReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.performanceFilter, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};

export const getCategoriesFilterListReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.categoriesFilterList, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};

export const getFileReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.file, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
