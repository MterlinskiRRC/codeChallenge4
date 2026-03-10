import { Router } from "express";
import { setCustomClaims } from "../controllers/adminController";
import { authenticate } from "../middleware/authenticate";
import { isAuthorized } from "../middleware/authorize";

const router = Router();

// POST /api/v1/admin/setCustomClaims (admin only)
router.post(
    "/setCustomClaims",
    authenticate,
    isAuthorized({ hasRole: ["admin"] }),
    setCustomClaims
);

export default router;
