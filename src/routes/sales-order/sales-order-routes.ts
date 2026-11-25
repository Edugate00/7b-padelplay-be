import express from "express";
import { PaymentRequestMW, XenditSimulatePaymentMW } from "../../middleware/validators/sales-order.validator";
import { paymentXenditController, simulateXenditPaymentController } from "../../controllers/xendit-controller/xendit-controller";

const router = express.Router();
export default function salesOrderRoute() {
    // Xendit Routes
    router.post("/xendit", [PaymentRequestMW], paymentXenditController);
    router.post(
        "/xendit/simulate",
        [XenditSimulatePaymentMW],
        simulateXenditPaymentController,
    );
    return router;
}