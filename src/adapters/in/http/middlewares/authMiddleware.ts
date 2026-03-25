import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import { UnauthorizedError } from "../../../../shared/errors/HttpErrors";

export interface AuthRequest extends Request
{
	userId?: string;
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction): void
{
	const authHeader = req.headers.authorization;

	if (!authHeader || !authHeader.startsWith("Bearer "))
	{
		throw new UnauthorizedError("Token not provided.");
	}

	const token = authHeader.split(" ")[1];

	try
	{
		const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { userId: string };
		req.userId = decoded.userId;
		next();
	}
	catch
	{
		throw new UnauthorizedError("Invalid or expired token.");
	}
}