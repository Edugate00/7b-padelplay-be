import express from "express";
import { CreateSalesOrderMW, PaymentRequestMW, XenditSimulatePaymentMW } from "../../middleware/validators/sales-order.validator";
import { paymentXenditController, simulateXenditPaymentController } from "../../controllers/xendit-controller/xendit-controller";
import { createSoController } from "../../controllers/sales-order-controller/sales-order-controller";

const router = express.Router();
export default function salesOrderRoute() {
    router.post("/", [CreateSalesOrderMW], createSoController);

    // Xendit Routes
    router.post("/xendit", [PaymentRequestMW], paymentXenditController);
    router.post(
        "/xendit/simulate",
        [XenditSimulatePaymentMW],
        simulateXenditPaymentController,
    );
    return router;
}