import mssql from "mssql";
import { runSelectQuery } from "../../config/db/db-helperQuery";
import { ISalesTypeRow } from "../../interfaces/master/sales-type-interface";

export async function getSalesTypes(
    distChan: string,
): Promise<ISalesTypeRow[]> {
    const dbName = process.env.DB_NAME!.toLowerCase();
    const query = `
        SELECT
            TVBVK.VKGRP AS SALES_GROUP,
            TVGRT.BEZEI AS SALES_TYPE
        FROM ${dbName}.TVBVK
        INNER JOIN ${dbName}.TVGRT
            ON TVGRT.MANDT = TVBVK.MANDT
           AND TVGRT.VKGRP = TVBVK.VKGRP
           AND TVGRT.SPRAS = @Language
        WHERE TVBVK.MANDT = @Client
          AND TVBVK.VKBUR = @DistChan
        ORDER BY TVBVK.VKGRP
    `;

    return runSelectQuery(query, {
        Client: { type: mssql.Char(3), value: process.env.CLIENT || "388" },
        Language: { type: mssql.Char(1), value: "E" },
        DistChan: { type: mssql.Char(4), value: distChan },
    });
}
