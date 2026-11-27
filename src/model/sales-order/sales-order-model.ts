import { runSelectQuery } from "../../config/db/db-helperQuery";
import mssql from "mssql";

export async function getPriceSO(bookingID: string) {
    try {
        const query = `
            SELECT TOP 1
                IT_VBAK.VBELN    AS SalesOrderID,
                (IT_VBAK.NETWR * 100) AS SalesOrderPrice,
                IT_VBAK.VTWEG as Location
                FROM ${process.env.DB_NAME!.toLowerCase()}.VBAK AS IT_VBAK                
              
                WHERE
                    ( IT_VBAK.VBELN = @BookingID )
                     AND IT_VBAK.MANDT = @Client
        `;
        const result = await runSelectQuery(query, {
            BookingID: {
                type: mssql.Char(10),
                value: bookingID,
            },
            Client: { type: mssql.Char(3), value: process.env.CLIENT || "388" },
        });

        return result[0]
    } catch (error) {
        throw error;
    }
}