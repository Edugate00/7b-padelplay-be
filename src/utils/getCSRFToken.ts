import { AxiosPromise, isAxiosError } from "axios";
import { IAuthorizationCredentials } from "../interfaces/auth/auth-interfaces";
import { IErrorAxios } from "../interfaces/utils/axios";
import { axiosService } from "../config/axios/axiosInstance";

export default async function getCSRFToken(): Promise<IAuthorizationCredentials> {
  const mandt = process.env.CLIENT ?? "388";

  const url = `/ZPAD_SRV_AUTH_SRV/getSecurityTokenSet(Id='')?sap-client=${encodeURIComponent(
    String(mandt)
  )}`;

  try {
    const sap = axiosService("SAP");
    const res = await sap.get<unknown>(url, {
      headers: { "X-CSRF-Token": "Fetch" },
      withCredentials: true,
    });

    // Ambil header secara aman (hindari undefined)
    const csrfHeader = res.headers["x-csrf-token"];
    const setCookie = res.headers["set-cookie"];

    const authToken: IAuthorizationCredentials = {
      csrf: typeof csrfHeader === "string" ? csrfHeader : "",
      cookie: Array.isArray(setCookie)
        ? setCookie
        : setCookie
        ? [String(setCookie)]
        : [],
    };

    return authToken;
  } catch (err: unknown) {
    let statusCode: number = 500; // Default status code
    let details: unknown = err;

    if (isAxiosError(err)) {
      statusCode = err.response?.status ?? 500;
      details = err.response?.data ?? err.toJSON?.() ?? err;
    }
    const axiosError: IErrorAxios = {
      success: false,
      message: "Failed get csrf token",
      statusCode,
      details: details as AxiosPromise<ErrorCallback>,
    };
    throw axiosError;
  }
}