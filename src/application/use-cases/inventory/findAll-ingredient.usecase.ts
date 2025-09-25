import { InventoryRepository } from "../../../domain/repository/inventory.repository";
import { IngredientEntity } from "../../../domain/entities/ingredient.entity";

export class FindAllIngredientsUseCase {
    constructor(
        private readonly inventoryRepository: InventoryRepository
    ) { }

    async execute(): Promise<IngredientEntity[]> {
        const ingredients = await this.inventoryRepository.findAll();
        return ingredients;
    }
}
