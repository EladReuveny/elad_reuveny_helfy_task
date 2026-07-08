let tasks = [];
let currentId = 1;
export const getTasks = () => tasks;
export const addTask = (createTaskDto) => {
    const newTask = {
        id: currentId++,
        title: createTaskDto.title,
        description: createTaskDto.description,
        priority: createTaskDto.priority,
        completed: false,
        createdAt: new Date(),
    };
    tasks.push(newTask);
    return newTask;
};
export const findTask = (id) => tasks.find((t) => t.id === id);
export const updateTask = (id, updateTaskDto) => {
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1)
        return null;
    tasks[index] = { ...tasks[index], ...updateTaskDto };
    return tasks[index];
};
export const deleteTask = (id) => {
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1)
        return false;
    tasks.splice(index, 1);
    return true;
};
export const toggleTask = (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task)
        return null;
    task.completed = !task.completed;
    return task;
};
//# sourceMappingURL=tasks.service.js.map