/** @format */

import { API_CONFIG } from "../../../../constant";
import axios from "../../../../httpService";
export const getLederBoardListReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.leaderBoardList, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};

export const getCategoryFlterListReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.categoryFilterList, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};

export const getMonthlyYearAndMonthFilterReq = async (query: any = {}) => {
  try {
    const res = await axios.get(
      API_CONFIG.path.monthlyCompYearAndMonthFilter,
      query
    );
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
