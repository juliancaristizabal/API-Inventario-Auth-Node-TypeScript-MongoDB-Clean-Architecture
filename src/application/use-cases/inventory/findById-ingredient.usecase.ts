import { IngredientEntity } from "../../../domain/entities/ingredient.entity";
import { InventoryRepository } from "../../../domain/repository/inventory.repository";

export class FindByIdIngredientUseCase {
  constructor(private readonly inventoryRepository: InventoryRepository) {}

  async execute(id: string): Promise<IngredientEntity> {
    if (!id) {
      throw new Error("El id es requerido");
    }

    const ingredient = await this.inventoryRepository.findById(id);

    if (!ingredient) {
      throw new Error("Ingrediente no encontrado");
    }

    return ingredient;
  }
}
