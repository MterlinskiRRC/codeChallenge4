import express from "express";
import projectRoutes from "./api/v1/routes/projectRoutes";
import adminRoutes from "./api/v1/routes/adminRoutes";
import { HTTP_STATUS } from "./constants/httpConstants";
import { UserRole } from "./api/v1/models/interfaces";

declare global {
    namespace Express {
        interface Request {
            user?: {
                uid: string;
                role: UserRole;
            };
        }
    }
}

const app = express();

app.use(express.json());

app.get("/api/v1/health", (req, res) => {
    res.status(HTTP_STATUS.OK).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

// Routes
app.use("/api/v1/projects", projectRoutes);
app.use("/api/v1/admin", adminRoutes);

export default app;
