export default function validateTask(req, res, next) {
    const { title, description, priority } = req.body;
    if (!title || !description) {
        return res.status(400).json({
            message: "Title and description are required",
        });
    }
    if (priority && !["low", "medium", "high"].includes(priority)) {
        return res.status(400).json({
            message: "Priority must be low | medium | high",
        });
    }
    next();
}
//# sourceMappingURL=validate-task.middleware.js.map