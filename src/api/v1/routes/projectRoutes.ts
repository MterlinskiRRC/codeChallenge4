import { Router } from "express";
import {
    getProjects,
    getProject,
    createProjectHandler,
    updateProjectHandler,
    deleteProjectHandler,
} from "../controllers/projectController";
import { authenticate } from "../middleware/authenticate";
import { isAuthorized } from "../middleware/authorize";

const router = Router();
const readRoles = ["admin", "lead", "developer"] as const;
const writeRoles = ["admin", "lead"] as const;

// GET /api/v1/projects
router.get("/", authenticate, isAuthorized({ hasRole: [...readRoles] }), getProjects);

// GET /api/v1/projects/:id
router.get("/:id", authenticate, isAuthorized({ hasRole: [...readRoles] }), getProject);

// POST /api/v1/projects
router.post("/", authenticate, isAuthorized({ hasRole: [...writeRoles] }), createProjectHandler);

// PUT /api/v1/projects/:id
router.put("/:id", authenticate, isAuthorized({ hasRole: [...writeRoles] }), updateProjectHandler);

// DELETE /api/v1/projects/:id
router.delete("/:id", authenticate, isAuthorized({ hasRole: ["admin"] }), deleteProjectHandler);

export default router;
