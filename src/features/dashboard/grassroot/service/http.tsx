/** @format */
import { API_CONFIG } from "../../../../constant";
import axios from "../../../../httpService";
export const getgrassRootListReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.grassRootList, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getgrassRootMonthAndYearFilterReq = async () => {
  try {
    const res = await axios.get(API_CONFIG.path.weeklyMonthAndYearFilter);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
