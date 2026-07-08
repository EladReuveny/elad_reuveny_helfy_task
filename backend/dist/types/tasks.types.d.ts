export type Priority = "low" | "medium" | "high";
export type Task = {
    id: number;
    title: string;
    description: string;
    completed: boolean;
    createdAt: Date;
    priority: Priority;
};
export type CreateTaskDto = Omit<Task, "id" | "createdAt" | "completed">;
export type UpdateTaskDto = Partial<Omit<Task, "id" | "createdAt">>;
//# sourceMappingURL=tasks.types.d.ts.map