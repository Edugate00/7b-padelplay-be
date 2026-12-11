// controllers/menu-controller/optionController.ts
import { Request, Response } from "express";
import axios from "axios";
import { getRestoOption } from "../../utils/oDataRequest/OData-Resto";
import { logger } from "../../config/logger/pino";
import { IOptionGroup, IResponseMenuOption } from "../../interfaces/resto/menu-interface";

export default async function getRestoOptionController(
    _req: Request,
    res: Response,
): Promise<void> {
    const materialName: string = res.locals.materialName;

    try {
        const items = (await getRestoOption(materialName)) as IResponseMenuOption;
        const rows = items?.d?.results ?? [];

        // Kelompokkan per grup, urutan dari SAP dipertahankan
        const groups = new Map<string, IOptionGroup>();
        for (const r of rows) {
            if (!groups.has(r.groupId)) {
                groups.set(r.groupId, {
                    groupId: r.groupId,
                    groupDesc: r.groupDesc,
                    options: [],
                });
            }
            groups.get(r.groupId)!.options.push({
                key: r.optionId,
                label: r.optionDesc,
                price: r.price == null || r.price === "" ? null : Number(r.price),
            });
        }

        res.status(200).json({
            success: true,
            message: "Success fetch menu options",
            data: { materialName, groups: [...groups.values()] },
        });
    } catch (error) {
        if (axios.isAxiosError(error)) {
            logger.error(
                {
                    status: error.response?.status,
                    statusText: error.response?.statusText,
                    data: error.response?.data,
                    url: error.config?.url,
                    method: error.config?.method,
                },
                "Failed to get resto option",
            );
        } else {
            logger.error(error, "Failed to get resto option");
        }

        res.status(500).json({ success: false, message: "Internal server error" });
    }
}