import type { CreateTaskDto, Task, UpdateTaskDto } from "../types/tasks.types.js";
export declare const getTasks: () => Task[];
export declare const addTask: (createTaskDto: CreateTaskDto) => Task;
export declare const findTask: (id: number) => Task | undefined;
export declare const updateTask: (id: number, updateTaskDto: UpdateTaskDto) => Task | null;
export declare const deleteTask: (id: number) => boolean;
export declare const toggleTask: (id: number) => Task | null;
//# sourceMappingURL=tasks.service.d.ts.map