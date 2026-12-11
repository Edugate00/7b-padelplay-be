import express from "express";
import getRestoMenuController from "../../controllers/menu-controller/menuController";
import getRestoOptionController from "../../controllers/menu-controller/optionController";
import { validateMenuOptionQuery } from "../../middleware/validators/menu.validator";

const router = express.Router();

export default function menuRouter() {
    router.get("/", (req, res) => {
        res.send("Welcome in menu api");
    });

    router.get("/menu", getRestoMenuController);

    router.get("/option", validateMenuOptionQuery, getRestoOptionController);
    return router;
}
