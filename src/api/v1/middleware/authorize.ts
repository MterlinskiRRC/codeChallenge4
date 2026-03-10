import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import { buildError } from "../errors/errors";
import { UserRole } from "../models/interfaces";

interface AuthorizeOptions {
    hasRole: Exclude<UserRole, undefined>[];
}

export const isAuthorized =
    ({ hasRole }: AuthorizeOptions) =>
    (req: Request, res: Response, next: NextFunction) => {
        const forbidden = (message: string, code: "ROLE_NOT_FOUND" | "INSUFFICIENT_ROLE") =>
            res.status(HTTP_STATUS.FORBIDDEN).json(buildError(message, code));

        const role = req.user?.role;

        if (!role) {
            return forbidden("Forbidden: No role found", "ROLE_NOT_FOUND");
        }

        if (!hasRole.includes(role)) {
            return forbidden("Forbidden: Insufficient role", "INSUFFICIENT_ROLE");
        }

        return next();
    };
