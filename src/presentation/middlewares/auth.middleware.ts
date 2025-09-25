import { Request, Response, NextFunction } from "express";
import { JwtServiceImpl } from "../../infrastructure/security/jwt.service";


const jwtService = new JwtServiceImpl();


interface ReqUser {
    userId: string;
    email: string
}

interface AuthenticatedRequest extends Request {
    user?: ReqUser
}

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers["authorization"];

    if (!authHeader) {
        return res.status(401).json({ message: "Authorization header missing" });
    }

    const token = authHeader.split(" ")[1]; // formato: "Bearer <token>"

    if (!token) {
        return res.status(401).json({ message: "Token missing" });
    }

    try {
        const decoded = jwtService.verify<{ userId: string; email: string }>(token);
        // guardamos en req.user para los controllers
        (req as any).user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}
