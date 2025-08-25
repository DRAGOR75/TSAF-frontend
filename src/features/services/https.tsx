/** @format */

import axios from "../../httpService";
import { API_CONFIG } from "../../constant";

export const uploadImgReq = async (id: string, body: any) => {
  try {
    const res = await axios.post(`${API_CONFIG.path.uploadImg}/${id}`, body);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
export const resetPasswordReq = async (body: { newPassword: string }) => {
  try {
    const res = await axios.post(API_CONFIG.path.resetPasswod, body);
    return res;
  } catch (error: any) {
    console.log("LOGIN ERROR :", error);

    throw error.response.data;
  }
};
export const getMonthFilterDataReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.monthlyFilterList, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
