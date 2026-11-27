import { Request, Response } from "express";
import axios from "axios";
import { getRestoMenu } from "../../utils/oDataRequest/OData-Resto";
import { logger } from "../../config/logger/pino";
import { IResponseMenu } from "../../interfaces/resto/menu-interface";

export default async function getRestoMenuController(
    req: Request,
    res: Response,
): Promise<void> {
    const distChan = process.env.POS_DIST_CHAN || "01";
    const waiterId: string = res.locals.user?.UserID;

    try {
        const items = await getRestoMenu(distChan, waiterId) as IResponseMenu;
        const rawListMenu = items?.d?.results ?? [];

        const listMenu = rawListMenu.map((item) => {
            return {
                ...item,
                disc: `${Math.abs(Number(item.disc) || 0)}%`,
            };
        });

        res.status(200).json({
            success: true,
            message: "Success fetch menu",
            data: { listMenu },
        });
    } catch (error) {
        console.error(error)
        if (axios.isAxiosError(error)) {
            logger.error(
                {
                    status: error.response?.status,
                    statusText: error.response?.statusText,
                    data: error.response?.data,
                    url: error.config?.url,
                    method: error.config?.method,
                },
                "Failed to get resto menu",
            );
        } else {
            logger.error(error, "Failed to get resto menu");
        }

        res.status(500).json({ success: false, message: "Internal server error" });
    }
}