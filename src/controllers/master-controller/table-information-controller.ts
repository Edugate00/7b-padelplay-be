import { Request, Response } from "express";
import { logger } from "../../config/logger/pino";
import { getTableInformation } from "../../model/master/table-information-model";
import { ITableInfo } from "../../interfaces/master/table-information-interface";

export default async function getTableInformationController(
    _req: Request,
    res: Response,
): Promise<void> {
    try {
        const rows = await getTableInformation();

        const tables: ITableInfo[] = rows.map((row) => ({
            tableCode: row.TABLE_CODE,
            tableInformation: row.TABLE_INFORMATION,
        }));

        res.status(200).json({
            success: true,
            message: "Success fetch table information",
            data: { tables },
        });
    } catch (error) {
        logger.error({ err: error }, "Failed to get table information");

        res.status(500).json({ success: false, message: "Internal server error" });
    }
}
