import { MongoInventoryDatasource } from "../../infrastructure/datasource/mongo-inventory.datasource";
import { CreateIngredientUseCase } from "../use-cases/inventory/create-ingredient.usecase";
import { DeleteIngredientUseCase } from "../use-cases/inventory/delete-ingredient.usecase";
import { FindAllIngredientsUseCase } from "../use-cases/inventory/findAll-ingredient.usecase";
import { FindByIdIngredientUseCase } from "../use-cases/inventory/findById-ingredient.usecase";
import { UpdateIngredientUseCase } from "../use-cases/inventory/update.ingredient.usecase";

export class InventoryUseCaseFactory {
  private static inventoryRepo = new MongoInventoryDatasource();

  static createCreateIngredientUseCase(): CreateIngredientUseCase {
    return new CreateIngredientUseCase(this.inventoryRepo);
  }

  static createFindAllIngredientsUseCase(): FindAllIngredientsUseCase {
    return new FindAllIngredientsUseCase(this.inventoryRepo);
  }

  static createFindByIdIngredientUseCase(): FindByIdIngredientUseCase {
    return new FindByIdIngredientUseCase(this.inventoryRepo);
  }

  static createUpdateIngredientUseCase(): UpdateIngredientUseCase {
    return new UpdateIngredientUseCase(this.inventoryRepo);
  }

  static createDeleteIngredientUseCase(): DeleteIngredientUseCase {
    return new DeleteIngredientUseCase(this.inventoryRepo);
  }
}
