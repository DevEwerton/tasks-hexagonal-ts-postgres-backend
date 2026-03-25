import { Request, Response, NextFunction } from "express";
import { Login } from "../../../../domain/use-cases/Login";
import { AuthRequest } from "../middlewares/authMiddleware";
import { Logout } from "../../../../domain/use-cases/Logout";
import { Register } from "../../../../domain/use-cases/Register";
import { PrismaAuthRepository } from "../../../out/database/PrismaAuthRepository";

const authRepository = new PrismaAuthRepository();
const loginUseCase = new Login(authRepository);
const logoutUseCase = new Logout(authRepository);
const registerUseCase = new Register(authRepository);

export async function loginController(req: Request, res: Response, next: NextFunction): Promise<void>
{
	try
	{
		const { email, password } = req.body;
		const result = await loginUseCase.execute({ email, password });
		res.status(200).json(result);
	}
	catch (error)
	{
		next(error);
	}
}

export async function registerController(req: Request, res: Response, next: NextFunction): Promise<void>
{
	try
	{
		const { name, email, password } = req.body;
		const result = await registerUseCase.execute({ name, email, password });
		res.status(201).json(result);
	}
	catch (error)
	{
		next(error);
	}
}

export async function logoutController(req: AuthRequest, res: Response, next: NextFunction): Promise<void>
{
	try
	{
		const userId = req.userId!;
		await logoutUseCase.execute(userId);
		res.status(204).send();
	}
	catch (error)
	{
		next(error);
	}
}