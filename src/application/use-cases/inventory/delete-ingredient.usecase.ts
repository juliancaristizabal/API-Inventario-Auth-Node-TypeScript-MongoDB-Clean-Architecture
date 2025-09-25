import { InventoryRepository } from "../../../domain/repository/inventory.repository";

export class DeleteIngredientUseCase {
  constructor(private readonly inventoryRepo: InventoryRepository) {}

  async execute(id: string): Promise<boolean> {
    if (!id || typeof id !== "string") {
      throw new Error("Valid ingredient ID is required");
    }

    try {
      const deleted = await this.inventoryRepo.delete(id);
      return deleted;
    } catch (err: any) {
      throw new Error(`Error deleting ingredient: ${err?.message ?? err}`);
    }
  }
}
