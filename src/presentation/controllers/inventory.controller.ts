import { Request, Response } from "express";
import { InventoryUseCaseFactory } from "../../application/factories/inventory.factory";


export class InventoryController {
  static async create(req: Request, res: Response) {
    try {
      const { name, unit, quantity, pricePerUnit } = req.body;

      if (!name || !unit || quantity == null || pricePerUnit == null) {
        return res.status(400).json({ error: "All fields are required" });
      }

      const createIngredientUseCase = InventoryUseCaseFactory.createCreateIngredientUseCase();

      const ingredient = await createIngredientUseCase.execute({
        name,
        unit,
        quantity,
        pricePerUnit,
      });

      return res.status(201).json({
        message: "Ingredient created successfully",
        data: ingredient,
      });
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  static async findAll(req: Request, res: Response) {
    try {
      const useCase = InventoryUseCaseFactory.createFindAllIngredientsUseCase();

      const ingredients = await useCase.execute();

      return res.status(200).json({
        message: "Lista de ingredientes obtenida",
        data: ingredients,
      });
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  static async findById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if(!id) return res.status(400).json({ message: "Missing ingredient id" })

      const useCase = InventoryUseCaseFactory.createFindByIdIngredientUseCase();
      
      const ingredient = await useCase.execute(id);
      return res.json(ingredient);
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  }


  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = req.body;

      if (!id) {
        return res.status(400).json({ error: "Ingredient ID is required" });
      }

      const useCase = InventoryUseCaseFactory.createUpdateIngredientUseCase();
      const updated = await useCase.execute(id, data);

      if (!updated) {
        return res.status(404).json({ error: "Ingredient not found" });
      }

      return res.status(200).json({
        message: "Ingredient updated successfully",
        ingredient: updated,
      });
    } catch (error: any) {
      return res.status(500).json({
        error: "Error updating ingredient",
        details: error?.message ?? error,
      });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
  
      if (!id) {
        return res.status(400).json({ error: "Ingredient ID is required" });
      }
  
      const useCase = InventoryUseCaseFactory.createDeleteIngredientUseCase();
      const deleted = await useCase.execute(id);
  
      if (!deleted) {
        return res.status(404).json({ error: "Ingredient not found" });
      }
  
      return res.status(200).json({
        message: "Ingredient deleted successfully",
      });
    } catch (error: any) {
      return res.status(500).json({
        error: "Error deleting ingredient",
        details: error?.message ?? error,
      });
    }
  }
  

}
