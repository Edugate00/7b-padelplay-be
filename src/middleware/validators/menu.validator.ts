import { RequestHandler } from "express";
import { menuOptionQuerySchema } from "../schemas/menu.schema";

export const validateMenuOptionQuery: RequestHandler = (req, res, next) => {
    const parsed = menuOptionQuerySchema.safeParse(req.query);

    if (!parsed.success) {
        const { fieldErrors, formErrors } = parsed.error.flatten();
        return res.status(422).json({
            success: false,
            message: "Validation failed",
            errors: {
                ...fieldErrors,
                _form: formErrors,
            },
        });
    }

    res.locals.materialName = parsed.data.materialName;
    return next();
};
