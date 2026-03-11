import { RequestHandler } from "express";
import { AuthorizationError } from "../errors/errors";
import { UserRole } from "../models/interfaces";

interface AuthorizationOptions {
  hasRole: Array<Exclude<UserRole, undefined>>;
}

const isAuthorized = (opts: AuthorizationOptions): RequestHandler => {
  return (req, res, next): void => {
    try {
      const role = (res.locals.role ?? req.user?.role) as UserRole;

      if (!role) {
        throw new AuthorizationError("Forbidden: No role found", "ROLE_NOT_FOUND");
      }

      if (!opts.hasRole.includes(role as Exclude<UserRole, undefined>)) {
        throw new AuthorizationError("Forbidden: Insufficient role", "INSUFFICIENT_ROLE");
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default isAuthorized;