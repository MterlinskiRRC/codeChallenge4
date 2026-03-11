import { Request, Response, NextFunction } from "express";
import { auth } from "../../../config/firebaseConfig";
import { AuthenticationError } from "../errors/errors";
import { UserRole } from "../models/interfaces";

const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AuthenticationError("Unauthorized: Missing token", "TOKEN_MISSING");
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      throw new AuthenticationError("Unauthorized: Missing token", "TOKEN_MISSING");
    }

    const decodedToken = await auth.verifyIdToken(token);
    const role = decodedToken.role as UserRole;

    req.user = {
      uid: decodedToken.uid,
      role,
    };

    res.locals.uid = decodedToken.uid;
    res.locals.role = role;

    next();
  } catch (error) {
    if (error instanceof AuthenticationError) {
      return next(error);
    }

    next(new AuthenticationError("Unauthorized: Invalid token", "INVALID_TOKEN"));
  }
};

export default authenticate;