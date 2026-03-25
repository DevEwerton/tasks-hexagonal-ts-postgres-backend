import { AppError } from "./AppError";

export class NotFoundError extends AppError
{
	constructor(message: string = "Resource not found.")
	{
		super(message, 404);
	}
}

export class UnauthorizedError extends AppError
{
	constructor(message: string = "Unauthorized.")
	{
		super(message, 401);
	}
}

export class ForbiddenError extends AppError
{
	constructor(message: string = "Forbidden.")
	{
		super(message, 403);
	}
}

export class ConflictError extends AppError
{
	constructor(message: string = "Resource already exists.")
	{
		super(message, 409);
	}
}