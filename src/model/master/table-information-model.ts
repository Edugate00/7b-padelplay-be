import mssql from "mssql";
import { runSelectQuery } from "../../config/db/db-helperQuery";
import { ITableInfoRow } from "../../interfaces/master/table-information-interface";


export async function getTableInformation(): Promise<ITableInfoRow[]> {
    const dbName = process.env.DB_NAME!.toLowerCase();
    const query = `
             SELECT
        T171.BZIRK  AS TABLE_CODE,
        T171T.BZTXT AS TABLE_INFORMATION
    FROM ${dbName}.T171 AS T171
    INNER JOIN ${dbName}.T171T AS T171T
        ON T171T.BZIRK = T171.BZIRK
    WHERE T171.BZIRK LIKE 'T%'
    ORDER BY T171.BZIRK
    `;

    return runSelectQuery(query, {
        Client: { type: mssql.Char(3), value: process.env.CLIENT || "388" },
    });
}
