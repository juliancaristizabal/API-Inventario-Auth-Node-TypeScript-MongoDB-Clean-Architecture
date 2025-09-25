import { Request, Response } from "express";
import { UserUseCaseFactory } from "../../application/factories/user.factory";

export class UserController {
  
  static async register(req: Request, res: Response): Promise<Response> {
    try {
      const { name, lastName, email, password } = req.body;

      const registerUseCase = UserUseCaseFactory.createRegisterUserUseCase();

      const result = await registerUseCase.execute({
        name,
        lastName,
        email,
        password,
      });

      return res.status(201).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async login(req: Request, res: Response): Promise<Response> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
      }

      const loginUserUseCase = UserUseCaseFactory.createLoginUserUseCase();

      const result = await loginUserUseCase.execute({ email, password })

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(401).json({ message: error.message || "Unauthorized" });
    }
  }
}
