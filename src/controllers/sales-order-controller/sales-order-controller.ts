import { Request, Response } from "express";
import { bookingResto } from "../../utils/oDataRequest/OData-Resto";
import { logger } from "../../config/logger/pino";
import {
  ICartLine,
  IPayloadODataCreateRestoSO,
  IPayloadRestoSOItem,
} from "../../interfaces/sales-order/sales-order-interface";

const generateRestoItems = (lines: ICartLine[]): IPayloadRestoSOItem[] => {
  const pad = (n: number) => String(n).padStart(6, "0");

  return lines.flatMap((l, idx) => {
    const parentNo = idx === 0 ? 1 : idx * 50;
    const parent = pad(parentNo);

    const children = (l.options ?? []).map((o, i) => ({
      itemNumber: pad(parentNo + 1 + i),
      highLevelItem: parent,
      materialId: o.key,
      quantity: String(l.quantity),
    }));

    return [
      {
        itemNumber: parent,
        highLevelItem: "000000",
        materialId: l.materialNo,
        quantity: String(l.quantity),
      },
      ...children,
    ];
  });
};

export default async function createSalesOrderController(
  req: Request,
  res: Response,
): Promise<void> {
  const distChan = process.env.POS_DIST_CHAN || "01";
  const waiterId: string = res.locals.user?.UserID;
  const { items, customer, tableNumber, salesType } = req.body;

  if (!waiterId) {
    res.status(401).json({ success: false, message: "Unauthorized" });
    return;
  }

  try {
    const payload: IPayloadODataCreateRestoSO = {
      customerName: customer?.name || "Guest",
      phoneNumber: customer?.phone ?? "",
      email: customer?.email ?? "",
      notes: "",
      isHold: "",
      distChan,
      waiterId,
      tableNumber: String(tableNumber),
      salesType: salesType ?? "",
      salesOrderItems: generateRestoItems(items),
    };

    const result = (await bookingResto(payload)) as {
      salesDocument?: string;
      notes?: string;
    };

    // salesDocument kosong = SAP gagal membuat SO, alasannya ada di notes
    if (!result.salesDocument) {
      logger.warn({ result, payload }, "SAP rejected sales order");
      res.status(422).json({
        success: false,
        message: result.notes?.trim() || "Gagal membuat sales order",
      });
      return;
    }

    res.status(201).json({
      success: true,
      message: "Success create sales order",
      data: { salesDocument: result.salesDocument },
    });
  } catch (error: any) {
    // bookingResto me-reject { message, details }, bukan AxiosError mentah
    logger.error(
      {
        message: error?.message,
        status: error?.details?.response?.status,
        data: error?.details?.response?.data,
        url: error?.details?.config?.url,
      },
      "Failed to create resto sales order",
    );

    res.status(500).json({ success: false, message: "Internal server error" });
  }
}
