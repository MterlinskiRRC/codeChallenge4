import { Request, Response } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import {
    getAllProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject,
} from "../services/projectService";

const getProjectId = (req: Request): number => Number(req.params.id);

const notFound = (res: Response) =>
    res.status(HTTP_STATUS.NOT_FOUND).json({
        message: "Project not found",
    });

export const getProjects = (_req: Request, res: Response) => {
    const projects = getAllProjects();
    return res.status(HTTP_STATUS.OK).json({
        message: "Projects retrieved",
        count: projects.length,
        data: projects,
    });
};

export const getProject = (req: Request, res: Response) => {
    const project = getProjectById(getProjectId(req));

    if (!project) {
        return notFound(res);
    }

    return res.status(HTTP_STATUS.OK).json(project);
};

export const createProjectHandler = (req: Request, res: Response) => {
    const { name, status } = req.body;

    if (!name || !status) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
            message: "name and status are required",
        });
    }

    const project = createProject({ name, status });

    return res.status(HTTP_STATUS.CREATED).json({
        message: "Project created",
        data: project,
    });
};

export const updateProjectHandler = (req: Request, res: Response) => {
    const { name, status } = req.body;

    const project = updateProject(getProjectId(req), { name, status });

    if (!project) {
        return notFound(res);
    }

    return res.status(HTTP_STATUS.OK).json({
        message: "Project updated",
        data: project,
    });
};

export const deleteProjectHandler = (req: Request, res: Response) => {
    const deleted = deleteProject(getProjectId(req));

    if (!deleted) {
        return notFound(res);
    }

    return res.status(HTTP_STATUS.OK).json({
        message: "Project deleted",
    });
};
