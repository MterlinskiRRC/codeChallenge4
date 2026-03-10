import { Request, Response } from "express";
import { auth } from "../../../config/firebaseConfig";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const setCustomClaims = async (req: Request, res: Response) => {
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
