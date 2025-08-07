import { type CreateFoodItemInput, type FoodItem } from '../schema';

export const createFoodItem = async (input: CreateFoodItemInput): Promise<FoodItem> => {
  // This is a placeholder declaration! Real code should be implemented here.
  // The goal of this handler is to add a new food item to the database with its nutritional information per 100g.
  // This allows building a comprehensive food database for tracking.
  return Promise.resolve({
    id: 1, // Placeholder ID
    name: input.name,
    calories_per_100g: input.calories_per_100g,
    protein_per_100g: input.protein_per_100g,
    carbs_per_100g: input.carbs_per_100g,
    fats_per_100g: input.fats_per_100g,
    is_liquid: input.is_liquid,
    created_at: new Date()
  } as FoodItem);
};