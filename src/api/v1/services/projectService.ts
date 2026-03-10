import { Project } from "../models/interfaces";

let projects: Project[] = [
    {
        id: 1,
        name: "Website Redesign",
        status: "active",
        createdAt: "2025-01-10T10:00:00.000Z",
    },
    {
        id: 2,
        name: "Mobile App v2",
        status: "planning",
        createdAt: "2025-01-08T10:00:00.000Z",
    },
    {
        id: 3,
        name: "API Migration",
        status: "active",
        createdAt: "2025-01-05T10:00:00.000Z",
    },
    {
        id: 4,
        name: "Security Audit",
        status: "completed",
        createdAt: "2025-01-03T10:00:00.000Z",
    },
];

const findProjectById = (id: number): Project | undefined =>
    projects.find((project) => project.id === id);

const getNextProjectId = (): number => {
    if (!projects.length) return 1;
    return Math.max(...projects.map((project) => project.id)) + 1;
};

export const getAllProjects = (): Project[] => projects;

export const getProjectById = (id: number): Project | undefined =>
    findProjectById(id);

export const createProject = (data: Pick<Project, "name" | "status">): Project => {
    const newProject: Project = {
        id: getNextProjectId(),
        name: data.name,
        status: data.status,
        createdAt: new Date().toISOString(),
    };
    projects.push(newProject);
    return newProject;
};

export const updateProject = (
    id: number,
    data: Partial<Pick<Project, "name" | "status">>
): Project | undefined => {
    const project = findProjectById(id);
    if (!project) return undefined;

    if (data.name !== undefined) project.name = data.name;
    if (data.status !== undefined) project.status = data.status;

    return project;
};

export const deleteProject = (id: number): boolean => {
    const index = projects.findIndex((project) => project.id === id);
    if (index === -1) return false;
    projects.splice(index, 1);
    return true;
};
