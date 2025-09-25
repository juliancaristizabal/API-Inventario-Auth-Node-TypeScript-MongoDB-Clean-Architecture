import { IngredientEntity } from "../../domain/entities/ingredient.entity";
import { InventoryRepository } from "../../domain/repository/inventory.repository";
import { IngredientModel } from "../database/mongo/models/ingredient.model";

function toIngredientEntity(doc: any): IngredientEntity {
    return new IngredientEntity({
        id: doc._id.toString(),
        name: doc.name,
        unit: doc.unit,
        quantity: doc.quantity,
        pricePerUnit: doc.pricePerUnit,
    });
}

export class MongoInventoryDatasource implements InventoryRepository {

    async create(item: IngredientEntity): Promise<IngredientEntity> {
        const created = await IngredientModel.create(item);
        return toIngredientEntity(created);
    }

    async findAll(): Promise<IngredientEntity[]> {
        const items = await IngredientModel.find();
        return items.map(toIngredientEntity);
    }

    async findById(id: string): Promise<IngredientEntity | null> {
        const item = await IngredientModel.findById(id);
        return item ? toIngredientEntity(item) : null;
    }

    async update(id: string, ingredient: Partial<IngredientEntity>): Promise<IngredientEntity | null> {
        const updated = await IngredientModel.findByIdAndUpdate(id, ingredient, { new: true });
        return updated ? toIngredientEntity(updated) : null;
    }

    async delete(id: string): Promise<boolean> {
        const result = await IngredientModel.findByIdAndDelete(id);
        return !result ?  false : true; 
    }
}
