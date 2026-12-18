import { Request, Response } from "express";
import { logger } from "../../config/logger/pino";
import { createSalesOrder } from "../../utils/oDataRequest/OData-Resto";
import { SalesOrderPayload } from "../../interfaces/utils/odata";

export const createSoController = async (req: Request, res: Response) => {
    const body = res.locals.createSalesOrder as Omit<
        SalesOrderPayload,
        "distChan" | "waiterId"
    >;
    const payload: SalesOrderPayload = {
        ...body,
        distChan: process.env.POS_DIST_CHAN || "01",
        waiterId: res.locals.user.UserID,
    };

    try {
        const response = await createSalesOrder(payload);

        res.status(201).json({
            success: true,
            message: "Sales order created",
            data: response.d,
            salesDocument: response.d?.salesDocument,
        });
    } catch (error) {
        logger.error({ error }, "Failed to create sales order");
        res.status(502).json({
            success: false,
            message: "Failed to create sales order",
        });
    }
};
