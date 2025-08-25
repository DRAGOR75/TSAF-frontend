import { API_CONFIG } from "../../../constant";
import axios from "../../../httpService";

export const loginReq = async (body: {
  userName: string;
  password: string;
}) => {
  try {
    const res = await axios.post(API_CONFIG.path.login, body);
    return res;
  } catch (error: any) {
    console.log("LOGIN ERROR :", error);

    throw error.response.data;
  }
};
