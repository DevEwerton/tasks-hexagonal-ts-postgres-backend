import { Task } from "../entities/Task";
import { UpdateTaskDTO } from "../../shared/dtos/TaskDTO";
import { TaskRepository } from "../../ports/output/TaskRepository";

export class UpdateTask
{
	constructor(private readonly taskRepository: TaskRepository) {}

	async execute(id: string, data: UpdateTaskDTO): Promise<Task>
	{
		if (!id || id.trim() === "")
		{
			throw new Error("Task ID is required.");
		}

		if (data.TSK_TITLE !== undefined && data.TSK_TITLE.trim() === "")
		{
			throw new Error("Task title cannot be empty.");
		}

		return this.taskRepository.update(id, data);
	}
}