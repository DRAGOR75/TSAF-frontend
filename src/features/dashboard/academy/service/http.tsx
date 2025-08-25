import { API_CONFIG } from "../../../../constant";
import axios from "../../../../httpService";

export const getAcademyListReq = async (query: any, body: any) => {
  try {
    const res = await axios.post(API_CONFIG.path.academyList, body, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const getAttendanceFilterListReq = async () => {
  try {
    const res = await axios.get(API_CONFIG.path.academyAttendanceFilter);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};

export const uploadFileReq = async (body: any) => {
  try {
    const res = await axios.post(API_CONFIG.path.uploadFile, body);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
