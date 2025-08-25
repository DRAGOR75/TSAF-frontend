/** @format */
import { API_CONFIG } from "../../../../constant";
import axios from "../../../../httpService";
export const getFocusAthleteListReq = async (query: any, body: any) => {
  try {
    const res = await axios.post(API_CONFIG.path.focusGroupList, body, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};

export const getFocusAttendanceFilterListReq = async () => {
  try {
    const res = await axios.get(API_CONFIG.path.focusgroupAttendanceFilter);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
