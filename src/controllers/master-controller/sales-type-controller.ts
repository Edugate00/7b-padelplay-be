import { Request, Response } from "express";
import { logger } from "../../config/logger/pino";
import { ISalesType } from "../../interfaces/master/sales-type-interface";
import { getSalesTypes } from "../../model/master/sales-type-model";

export default async function getSalesTypeController(
    _req: Request,
    res: Response,
): Promise<void> {
    const distChan = process.env.POS_DIST_CHAN || "01";

    try {
        const rows = await getSalesTypes(distChan);

        const salesTypes: ISalesType[] = rows.map((row) => ({
            salesGroup: row.SALES_GROUP,
            salesType: row.SALES_TYPE,
        }));

        res.status(200).json({
            success: true,
            message: "Success fetch sales type",
            data: { distChan, salesTypes },
        });
    } catch (error) {
        logger.error({ err: error, distChan }, "Failed to get sales type");

        res.status(500).json({ success: false, message: "Internal server error" });
    }
}
