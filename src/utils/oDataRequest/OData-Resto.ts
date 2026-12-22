import { axiosService } from "../../config/axios/axiosInstance";
import {
  IAuthorizationCredentials,
  IErrorAxios,
} from "../../interfaces/auth/auth-interfaces";
import {
  IPayloadODataCreateRestoSO,
  IResultCreateRestoSO,
} from "../../interfaces/sales-order/sales-order-interface";
import { IQueryParamsOData } from "../../interfaces/utils/odata";
import getCSRFToken from "../getCSRFToken";
import { requestReadWithParams } from "./OData-Request";

export const getRestoMenu = async (distChan: string, waiterId?: string) => {
  const params = {
    $filter: `distChan eq '${distChan}' and waiterId eq '${waiterId}'`,
    $expand: "listCategory",
  } as IQueryParamsOData;
  return requestReadWithParams(params, "ZRESTO_SRV/listMenuSet");
};

export const getRestoOption = async (materialName?: string) => {
  if (!materialName) {
    throw new Error("getRestoOption: materialName is required");
  }
  const params = {
    $filter: `materialName eq '${materialName.replace(/'/g, "''")}'`,
  } as IQueryParamsOData;
  return requestReadWithParams(params, "ZRESTO_SRV/listOptionSet");
};

export const bookingResto = async (
  payload: IPayloadODataCreateRestoSO,
  srvName = "ZRESTO_SRV",
) => {
  const mandt = process.env.CLIENT || (388 as number);
  return new Promise(async (resolve, reject) => {
    try {
      const sap = axiosService("SAP");
      const credentials = (await getCSRFToken()) as IAuthorizationCredentials;
      const resp = await sap.post(
        `/${srvName}/createSalesOrderSet?sap-client=${mandt}`,
        payload,
        {
          headers: {
            "x-csrf-token": credentials.csrf,
            "Content-Type": "application/json",
            Accept: "application/json",
            Cookie: credentials.cookie.join("; "),
          },
        },
      );
      resolve((resp.data as IResultCreateRestoSO).d);
    } catch (error: any) {
      const message =
        error?.response?.data?.error?.message?.value ?? error?.message;
      reject({ message, details: error } as IErrorAxios);
    }
  });
};
