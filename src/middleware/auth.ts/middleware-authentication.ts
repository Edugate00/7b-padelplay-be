import { NextFunction, Request, Response } from "express";
import { JwtPayload } from "jsonwebtoken";
import { decryptId, verifyJWT } from "../../utils/encryptDecrpyt";
import { ResponseError } from "../../interfaces/response/error";
import { isResponseError } from "../../utils/handling-response-error";

export default async function AuthenticatedMiddleware(
    req: Request,
    res: Response,
    next: NextFunction,
) {
    try {
        const token = req.cookies.authToken;
        if (!token) {
            throw {
                statusCode: 401,
                success: false,
                message: "Unauthorized: Please log in to check-in",
            } as ResponseError;
        }

        const user = (await verifyJWT(token as string)) as JwtPayload;
        const serializedUser = user.serilizedUser;

        if (!serializedUser?.UserID) {
            throw {
                statusCode: 401,
                success: false,
                message: "Unauthorized: invalid user payload",
            } as ResponseError;
        }

        const decryptedUserID = decryptId(serializedUser.UserID);
        if (!decryptedUserID) {
            throw {
                statusCode: 401,
                success: false,
                message: "Unauthorized: failed to decrypt user ID",
            } as ResponseError;
        }

        const userPayload = {
            Email: serializedUser.Email,
            UserID: decryptedUserID,
            Location: serializedUser.Location,
        };
        req.user = userPayload;
        res.locals.user = userPayload;
        return next();
    } catch (error: unknown) {
        if (isResponseError(error)) {
            return res.status(error.statusCode ?? 401).json(error);
        }

        return res.status(401).json({
            statusCode: 401,
            success: false,
            message: "Unauthorized: invalid or expired token",
        });
    }
}
