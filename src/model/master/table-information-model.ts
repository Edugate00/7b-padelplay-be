import mssql from "mssql";
import { runSelectQuery } from "../../config/db/db-helperQuery";
import { ITableInfoRow } from "../../interfaces/master/table-information-interface";

/**
 * Ambil daftar meja (table information) dari customer group 5.
 *
 * Padanan ABAP:
 *   SELECT tvv5~bezei AS TABLE_INFORMATION
 *     FROM tvv5
 *    WHERE tvv5~kvgr5 = 'C*'
 *
 * Filter di-hardcode ke prefix 'C' (tanpa parameter).
 */
export async function getTableInformation(): Promise<ITableInfoRow[]> {
    const dbName = process.env.DB_NAME!.toLowerCase();
    const query = `
             SELECT
                TVV5.KVGR5  AS TABLE_CODE,
                TVV5T.BEZEI AS TABLE_INFORMATION
            FROM ${dbName}.TVV5 
            INNER JOIN ${dbName}.TVV5T
                ON TVV5T.KVGR5 = TVV5.KVGR5
            WHERE TVV5.KVGR5 LIKE 'C%'
    `;

    return runSelectQuery(query, {
        Client: { type: mssql.Char(3), value: process.env.CLIENT || "388" },
    });
}
