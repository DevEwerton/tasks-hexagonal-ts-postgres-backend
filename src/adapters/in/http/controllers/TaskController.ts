import { Response, NextFunction } from "express";
import { AuthRequest } from "../middlewares/authMiddleware";
import { CreateTask } from "../../../../domain/use-cases/CreateTask";
import { ListTasks } from "../../../../domain/use-cases/ListTasks";
import { UpdateTask } from "../../../../domain/use-cases/UpdateTask";
import { DeleteTask } from "../../../../domain/use-cases/DeleteTask";
import { ToggleTask } from "../../../../domain/use-cases/ToggleTask";
import { PrismaTaskRepository } from "../../../out/database/PrismaTaskRepository";

const taskRepository = new PrismaTaskRepository();
const createTaskUseCase = new CreateTask(taskRepository);
const listTasksUseCase = new ListTasks(taskRepository);
const updateTaskUseCase = new UpdateTask(taskRepository);
const deleteTaskUseCase = new DeleteTask(taskRepository);
const toggleTaskUseCase = new ToggleTask(taskRepository);

export async function createTaskController(req: AuthRequest, res: Response, next: NextFunction): Promise<void>
{
	try
	{
		const { title, description, userId } = req.body;
		const task = await createTaskUseCase.execute({ TSK_USER_ID: userId, TSK_TITLE: title, TSK_DESCRIPTION: description });
		res.status(201).json(task);
	}
	catch (error)
	{
		next(error);
	}
}

export async function listTasksController(req: AuthRequest, res: Response, next: NextFunction): Promise<void>
{
	try
	{
		const userId = req.params.id as string;
		const tasks = await listTasksUseCase.execute(userId);
		res.status(200).json(tasks);
	}
	catch (error)
	{
		next(error);
	}
}

export async function updateTaskController(req: AuthRequest, res: Response, next: NextFunction): Promise<void>
{
	try
	{
		const id = req.params.id as string;
		const { title, description } = req.body;
        const task = await updateTaskUseCase.execute(id, { TSK_ID: id, TSK_TITLE: title, TSK_DESCRIPTION: description });
		res.status(200).json(task);
	}
	catch (error)
	{
		next(error);
	}
}

export async function deleteTaskController(req: AuthRequest, res: Response, next: NextFunction): Promise<void>
{
	try
	{
		const id = req.params.id as string;
		const userId = req.userId!;
		await deleteTaskUseCase.execute(id, userId);
		res.status(204).send();
	}
	catch (error)
	{
		next(error);
	}
}

export async function toggleTaskController(req: AuthRequest, res: Response, next: NextFunction): Promise<void>
{
	try
	{
		const id = req.params.id as string;
		const userId = req.userId!;
		await toggleTaskUseCase.execute(id, userId);
		res.status(204).send();
	}
	catch (error)
	{
		next(error);
	}
}