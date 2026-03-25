import { Task } from "../../../domain/entities/Task";
import { TaskRepository } from "../../../ports/output/TaskRepository";
import { CreateTaskDTO, UpdateTaskDTO } from "../../../shared/dtos/TaskDTO";
import { NotFoundError, ForbiddenError } from "../../../shared/errors/HttpErrors";
import prisma from "./prismaClient";

function mapTask(task: any): Task
{
	return {
		id: task.TSK_ID,
		userId: task.TSK_USER_ID,
		title: task.TSK_TITLE,
		description: task.TSK_DESCRIPTION ?? undefined,
		completed: task.TSK_COMPLETED,
		createdAt: task.TSK_CREATED_AT,
		updatedAt: task.TSK_UPDATED_AT,
	};
}

export class PrismaTaskRepository implements TaskRepository
{
	async findAllByUserId(userId: string): Promise<Task[]>
	{
		const tasks = await prisma.task.findMany({
			where: { TSK_USER_ID: userId },
			orderBy: { TSK_CREATED_AT: "desc" },
		});

		return tasks.map(mapTask);
	}

	async save(data: CreateTaskDTO): Promise<Task>
	{
		const task = await prisma.task.create({
			data:
			{
				TSK_USER_ID: data.TSK_USER_ID,
				TSK_TITLE: data.TSK_TITLE,
				TSK_DESCRIPTION: data.TSK_DESCRIPTION ?? null,
			},
		});

		return mapTask(task);
	}

	async update(id: string, data: UpdateTaskDTO): Promise<Task>
	{
		const task = await prisma.task.findUnique({
			where: { TSK_ID: id },
		});

		if (!task) { throw new NotFoundError("Task not found."); }

		const updated = await prisma.task.update({
			where: { TSK_ID: id },
			data:
			{
				TSK_TITLE: data.TSK_TITLE ?? task.TSK_TITLE,
				TSK_DESCRIPTION: data.TSK_DESCRIPTION ?? task.TSK_DESCRIPTION,
				TSK_UPDATED_AT: new Date(),
			},
		});

		return mapTask(updated);
	}

	async delete(id: string, userId: string): Promise<void>
	{
		const task = await prisma.task.findUnique({
			where: { TSK_ID: id },
		});

		if (!task) { throw new NotFoundError("Task not found."); }
		if (task.TSK_USER_ID !== userId) { throw new ForbiddenError("You are not allowed to delete this task."); }

		await prisma.task.delete({
			where: { TSK_ID: id },
		});
	}

	async toggle(id: string, userId: string): Promise<Task>
	{
		const task = await prisma.task.findUnique({
			where: { TSK_ID: id },
		});

		if (!task) { throw new NotFoundError("Task not found."); }
		if (task.TSK_USER_ID !== userId) { throw new ForbiddenError("You are not allowed to toggle this task."); }

		const updated = await prisma.task.update({
			where: { TSK_ID: id },
			data:
			{
				TSK_COMPLETED: !task.TSK_COMPLETED,
				TSK_UPDATED_AT: new Date(),
			},
		});

		return mapTask(updated);
	}
}