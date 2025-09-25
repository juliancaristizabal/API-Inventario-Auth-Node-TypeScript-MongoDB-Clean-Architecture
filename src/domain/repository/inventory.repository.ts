import { IngredientEntity } from "../entities/ingredient.entity";

export abstract class InventoryRepository {
    abstract create(ingredient: IngredientEntity): Promise<IngredientEntity>;
    abstract findById(id: string): Promise<IngredientEntity | null>;
    abstract findAll(): Promise<IngredientEntity[]>;
    abstract update(id: string, ingredient: Partial<IngredientEntity>): Promise<IngredientEntity | null>;
    abstract delete(id: string): Promise<boolean>;
}