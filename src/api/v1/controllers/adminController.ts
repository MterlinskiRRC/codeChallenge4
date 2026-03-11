import { Request, Response } from "express";
import { auth, signInWithEmailAndPassword } from "../../../config/firebaseConfig";
import { HTTP_STATUS } from "../../../constants/httpConstants";

const invalidFirebaseCredentials = new Set([
    "EMAIL_NOT_FOUND",
    "INVALID_PASSWORD",
    "INVALID_LOGIN_CREDENTIALS",
    "USER_DISABLED",
]);

export const signInHandler = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
            message: "email and password are required",
        });
    }

    try {
        const signInResult = await signInWithEmailAndPassword(email, password);

        return res.status(HTTP_STATUS.OK).json({
            message: "Sign in successful",
            data: signInResult,
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Unable to sign in";
        const status = invalidFirebaseCredentials.has(message)
            ? HTTP_STATUS.UNAUTHORIZED
            : HTTP_STATUS.INTERNAL_SERVER_ERROR;

        return res.status(status).json({
            message,
        });
    }
};

export const setCustomClaimsHandler = async (req: Request, res: Response) => {
    const { uid, role } = req.body;

    if (!uid || !role) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
            message: "uid and role are required",
        });
    }

    await auth.setCustomUserClaims(uid, { role });

    return res.status(HTTP_STATUS.OK).json({
        message: "Custom claims updated",
        uid,
        role,
    });
};