import { IQueryParamsOData } from "../../interfaces/utils/odata";
import { requestReadWithParams } from "./OData-Request";


export const getRestoMenu = async (distChan: string, waiterId?: string) => {
    const params = {
        $filter: `distChan eq '${distChan}' and waiterId eq '${(waiterId)}'`,
        $expand: "listOption",
    } as IQueryParamsOData;
    return requestReadWithParams(params, "ZRESTO_SRV/listMenuSet");
};
