import { IMenuOptionOData, IOptionGroup } from "../../interfaces/resto/menu-interface";
import { IQueryParamsOData } from "../../interfaces/utils/odata";
import { requestReadWithParams } from "./OData-Request";

export const getRestoMenu = async (distChan: string) => {
    const params = {
        $filter: `distChan eq '${distChan}'`,
        $expand: "listOption",
    } as IQueryParamsOData;
    return requestReadWithParams(params, "ZRESTO_SRV/listMenuSet");
};


