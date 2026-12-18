import { axiosService } from "../../config/axios/axiosInstance";
import { logger } from "../../config/logger/pino";
import { IAuthorizationCredentials } from "../../interfaces/auth/auth-interfaces";
import { IErrorAxios } from "../../interfaces/utils/axios";
import { CreateSalesOrderResponse, IQueryParamsOData, SalesOrderPayload } from "../../interfaces/utils/odata";
import { IReturnBapiret } from "../../interfaces/utils/return";
import getCSRFToken from "../getCSRFToken";
import { requestReadWithParams } from "./OData-Request";


export const getRestoMenu = async (distChan: string, waiterId?: string) => {
    const params = {
        $filter: `distChan eq '${distChan}' and waiterId eq '${(waiterId)}'`,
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

export const createSalesOrder = async (
    payload: SalesOrderPayload,
): Promise<CreateSalesOrderResponse> => {
    const sap = axiosService("SAP");
    const mandt = process.env.CLIENT || 388;

    try {
        const credentials = (await getCSRFToken()) as IAuthorizationCredentials;

        logger.info({ payload }, "Create sales order payload");

        const resp = await sap.post<CreateSalesOrderResponse>(
            `/ZRESTO_SRV/createSalesOrderSet?sap-client=${mandt}`,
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

        logger.info(
            { data: resp.data },
            "Create sales order response from OData",
        );

        return resp.data;
    } catch (error) {
        console.error(error);

        const axiosError = {
            success: false,
            message: "Failed to create sales order",
            details: error,
        } as IErrorAxios;

        throw axiosError;
    }
};
