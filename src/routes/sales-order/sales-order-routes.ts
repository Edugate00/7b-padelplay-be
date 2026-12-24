import express, { Request, Response } from "express";
import { CreateSalesOrderMW, PaymentRequestMW, XenditSimulatePaymentMW } from "../../middleware/validators/sales-order.validator";
import { paymentXenditController, simulateXenditPaymentController } from "../../controllers/xendit-controller/xendit-controller";
import createSalesOrderController from "../../controllers/sales-order-controller/sales-order-controller";

const router = express.Router();
export default function salesOrderRoute() {
    router.get("/", (req: Request, res: Response) => {
        // isi handler nanti
        res.status(200).json({
            message: "Welcome to Sales Order API",
        });
    });

    router.post(
        "/create-sales-order",
        [CreateSalesOrderMW],
        createSalesOrderController,
    );

    // Xendit Routes
    router.post("/xendit", [PaymentRequestMW], paymentXenditController);
    router.post(
        "/xendit/simulate",
        [XenditSimulatePaymentMW],
        simulateXenditPaymentController,
    );
    return router;
}