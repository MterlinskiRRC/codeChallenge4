export interface Project {
    id: number;
    name: string;
    status: string;
    createdAt: string;
}

export type UserRole = "admin" | "lead" | "developer" | undefined;
