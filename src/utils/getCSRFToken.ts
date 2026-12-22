import { axiosService } from "../config/axios/axiosInstance";
import {
  IAuthorizationCredentials,
  IErrorAxios,
} from "../interfaces/auth/auth-interfaces";

export default function getCSRFToken() {
  return new Promise(async (resolve, reject) => {
    try {
      const sap = axiosService("SAP");
      const mandt = process.env.CLIENT || 388;
      const result = await sap.get(
        `/ZPAD_SRV_AUTH_SRV/getSecurityTokenSet(Id='')?sap-client=${mandt}`,
        {
          headers: {
            "X-CSRF-Token": "Fetch",
          },
          withCredentials: true,
        },
      );
      const authorizationToken = {
        csrf: result.headers["x-csrf-token"],
        cookie: result.headers["set-cookie"],
      } as IAuthorizationCredentials;
      resolve(authorizationToken);
    } catch (error: Promise<ErrorCallback> | any) {
      const axiosError = {
        message: "Failed get csrf token",
        messageDetail: error?.message,
        statusCode: 500,
        details: error,
      } as IErrorAxios;
      reject(axiosError);
    }
  });
}
