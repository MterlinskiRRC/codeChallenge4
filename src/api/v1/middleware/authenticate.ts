import { Request, Response, NextFunction } from "express";
import { auth } from "../../../config/firebaseConfig";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import { buildError } from "../errors/errors";
import { UserRole } from "../models/interfaces";

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res
            .status(HTTP_STATUS.UNAUTHORIZED)
            .json(buildError("Unauthorized: No token provided", "TOKEN_NOT_FOUND"));
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = await auth.verifyIdToken(token);

        req.user = {
            uid: decoded.uid,
            role: decoded.role as UserRole,
        };

        return next();
    } catch {
        return res
            .status(HTTP_STATUS.UNAUTHORIZED)
            .json(buildError("Unauthorized: Invalid token", "TOKEN_INVALID"));
    }
};
