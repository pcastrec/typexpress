import type { NextFunction, Request, Response } from "express";

export class HttpError extends Error {
    constructor(
        readonly statusCode: number,
        message: string,
    ) {
        super(message)
        this.name = this.constructor.name
    }
}

export class ValidationError extends HttpError {
    constructor(message = "Validation Failed") { super(400, message) }
}
export class BadRequestError extends HttpError {
    constructor(message = "Bad Request") { super(400, message) }
}
export class UnauthorizedError extends HttpError {
    constructor(message = "Unauthorized") { super(401, message) }
}
export class ForbiddenError extends HttpError {
    constructor(message = "Forbidden") { super(403, message) }
}
export class NotFoundError extends HttpError {
    constructor(message = "Not Found") { super(404, message) }
}
export class ConflictError extends HttpError {
    constructor(message = "Conflict") { super(409, message) }
}
export class CredentialsError extends HttpError {
    constructor(message = "Invalid Credentials") { super(498, message) }
}

export function errMiddleware(
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
): void {
    if (err instanceof HttpError) {
        res.status(err.statusCode).json({ error: err.message })
        return
    }
    console.error("Wild errors occured", err)
    res.status(500).json({ error: "Wild error appeared" })
}