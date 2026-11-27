import { Request, Response } from "express";
import { logger } from "../../config/logger/pino";
import { axiosService } from "../../config/axios/axiosInstance";
import axios from "axios";
import { getPriceSO } from "../../model/sales-order/sales-order-model";
import { PriceDetail, XenditPaymentRequestResponse } from "../../interfaces/sales-order/sales-order-interface";

const xendit = axiosService("XENDIT");

export const paymentXenditController = async (
    req: Request,
    res: Response,
) => {
    try {
        const { bookingID } = res.locals.order;
        const priceDetails = (await getPriceSO(bookingID)) as PriceDetail;
        if (!priceDetails || typeof priceDetails.SalesOrderPrice !== "number") {
            res.status(404).json({
                success: false,
                message: `Price for booking ${bookingID} not found.`,
            });
            return;
        }
        const amount = Math.round(priceDetails.SalesOrderPrice);

        const payload = {
            "reference_id": bookingID,
            "type": "PAY",
            "country": "ID",
            "currency": "IDR",
            "request_amount": amount,
            "capture_method": "AUTOMATIC",
            "channel_code": "QRIS",
            "channel_properties": {
                "qr_string_type": "DYNAMIC"
            },
            "description": "7B bill",
            "metadata": {
                "order_id": bookingID
            }
        };
        logger.info(payload, "💳 Xendit Payload:");

        let data: XenditPaymentRequestResponse;
        const response = await xendit.post<XenditPaymentRequestResponse>(
            "/v3/payment_requests",
            payload
        );
        data = response.data;
        res.status(201).json({
            success: true,
            message: "Invoice created successfully.",
            data
        });
    } catch (error) {
        if (axios.isAxiosError(error)) {
            logger.error({
                status: error.response?.status,
                statusText: error.response?.statusText,
                data: error.response?.data,
                url: error.config?.url,
                method: error.config?.method,
            }, "Failed to request xendit payment");
        } else {
            logger.error(error, "Failed to request xendit payment");
        }
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

export const simulateXenditPaymentController = async (req: Request, res: Response) => {
    const { paymentRequestId, amount, distChan } = res.locals

    try {
        const xenditClient = xendit
        const response = await xenditClient.post(
            `https://api.xendit.co/v3/payment_requests/${paymentRequestId}/simulate`,
            {
                "amount": Number(amount),
            },
        );
        res.json(response.data);
    } catch (error) {
        console.error(error)
        res.status(500).json({
            message: "Failed to simulate payment",
            error: error,
        });
    }
}