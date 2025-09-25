import { IngredientEntity, IngredientUnit } from "../../../domain/entities/ingredient.entity";
import { InventoryRepository } from '../../../domain/repository/inventory.repository';

export interface CreateIngredientDto {
    name: string;
    unit: IngredientUnit;
    quantity: number;
    pricePerUnit: number;
}

export class CreateIngredientUseCase {
    constructor(
        private readonly inventoryRepo: InventoryRepository
    ) { }

    async execute(data: CreateIngredientDto): Promise<IngredientEntity> {
        if (!data || typeof data !== "object") {
            throw new Error("Input data is required");
        }

        const name = (data.name ?? "").toString().trim();
        const unit = data.unit;
        const quantity = Number(data.quantity);
        const pricePerUnit = Number(data.pricePerUnit);

        if (!name) {
            throw new Error("Ingredient name is required");
        }
        if (!unit) {
            throw new Error("Unit is required (e.g. kg, l, un)");
        }
        if (Number.isNaN(quantity) || quantity < 0) {
            throw new Error("Quantity must be a number >= 0");
        }
        if (Number.isNaN(pricePerUnit) || pricePerUnit < 0) {
            throw new Error("pricePerUnit must be a number >= 0");
        }

        const ingredient = new IngredientEntity({
            name,
            unit,
            quantity,   
            pricePerUnit,
        });

        try {
            const created = await this.inventoryRepo.create(ingredient);
            return created;
        } catch (err: any) {
            throw new Error(`Error creating ingredient: ${err?.message ?? err}`);
        }
    }
}
