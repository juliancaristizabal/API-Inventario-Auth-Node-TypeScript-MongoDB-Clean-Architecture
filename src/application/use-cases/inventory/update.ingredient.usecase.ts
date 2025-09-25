import { InventoryRepository } from "../../../domain/repository/inventory.repository";
import { IngredientEntity, IngredientUnit } from "../../../domain/entities/ingredient.entity";

export interface UpdateIngredientDto {
  name?: string;
  unit?: IngredientUnit;
  quantity?: number;
  pricePerUnit?: number;
}

export class UpdateIngredientUseCase {

  private allowedUnits: IngredientUnit[] = ["kg", "g", "l", "ml", "unit"];

  constructor(private readonly inventoryRepository: InventoryRepository) {}

  async execute(id: string, data: UpdateIngredientDto): Promise<IngredientEntity> {
    if (!id) {
      throw new Error("Ingredient id is required");
    }

    if (!data || Object.keys(data).length === 0) {
      throw new Error("At least one field must be provided to update");
    }

    const updatePayload: Partial<IngredientEntity> = {};

    if (data.name !== undefined) {
      const name = String(data.name).trim();
      if (!name) {
        throw new Error("If provided, name cannot be empty");
      }
      updatePayload.name = name;
    }

    if (data.unit !== undefined) {
      const unit = String(data.unit) as IngredientUnit;
      if (!this.allowedUnits.includes(unit)) {
        throw new Error(`Unit must be one of: ${this.allowedUnits.join(", ")}`);
      }
      updatePayload.unit = unit;
    }

    if (data.quantity !== undefined) {
      const q = Number(data.quantity);
      if (Number.isNaN(q) || q < 0) {
        throw new Error("Quantity must be a number >= 0");
      }
      updatePayload.quantity = q;
    }

    if (data.pricePerUnit !== undefined) {
      const p = Number(data.pricePerUnit);
      if (Number.isNaN(p) || p < 0) {
        throw new Error("pricePerUnit must be a number >= 0");
      }
      updatePayload.pricePerUnit = p;
    }

    try {

      const existing = await this.inventoryRepository.findById(id);
      if (!existing) {
        throw new Error("Ingredient not found");
      }

      const updated = await this.inventoryRepository.update(id, updatePayload);

      if (!updated) {
        throw new Error("Failed to update ingredient");
      }

      return updated;
    } catch (err: any) {

      throw new Error(`Error updating ingredient: ${err?.message ?? err}`);
    }
  }
}
