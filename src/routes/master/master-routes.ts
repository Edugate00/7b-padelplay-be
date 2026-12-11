import express from "express";
import getSalesTypeController from "../../controllers/master-controller/sales-type-controller";
import getTableInformationController from "../../controllers/master-controller/table-information-controller";

const router = express.Router();

export default function masterRouter() {
    router.get("/sales-type", getSalesTypeController);
    router.get("/table-information", getTableInformationController);
    return router;
}
