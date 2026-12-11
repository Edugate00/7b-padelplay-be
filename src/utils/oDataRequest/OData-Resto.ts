import { IQueryParamsOData } from "../../interfaces/utils/odata";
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
