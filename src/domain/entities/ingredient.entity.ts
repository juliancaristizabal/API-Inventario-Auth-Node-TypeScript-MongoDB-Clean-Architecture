export type IngredientUnit = "kg" | "g" | "l" | "ml" | "unit";

export interface Ingredient {
  id?: string;
  name: string;
  unit: IngredientUnit;
  quantity: number;
  pricePerUnit: number;
}

export class IngredientEntity {
  public id?: string;
  public name: string;
  public unit: IngredientUnit;
  public quantity: number;
  public pricePerUnit: number;
  public createdAt: Date;
  public updatedAt: Date;

  constructor(options: Ingredient) {
    if (options.id) this.id = options.id;
    this.name = options.name;
    this.unit = options.unit;
    this.quantity = options.quantity;
    this.pricePerUnit = options.pricePerUnit;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}
