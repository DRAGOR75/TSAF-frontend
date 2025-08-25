/** @format */
import { API_CONFIG } from "../../../../constant";
import axios from "../../../../httpService";
export const getgrassRootCentreListReq = async (query: any) => {
  try {
    const res = await axios.get(API_CONFIG.path.grassRootCentreList, query);
    return res;
  } catch (error: any) {
    console.log("ERROR ", error);
    throw error?.response;
  }
};
