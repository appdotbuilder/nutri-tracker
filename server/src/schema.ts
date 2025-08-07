import { z } from 'zod';

// User daily targets schema
export const userTargetsSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  daily_calories: z.number().positive(),
  daily_protein: z.number().positive(), // in grams
  daily_carbohydrates: z.number().positive(), // in grams
  daily_fats: z.number().positive(), // in grams
  daily_fluids: z.number().positive(), // in milliliters
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type UserTargets = z.infer<typeof userTargetsSchema>;

// Food item schema with nutritional information per 100g
export const foodItemSchema = z.object({
  id: z.number(),
  name: z.string(),
  calories_per_100g: z.number().nonnegative(),
  protein_per_100g: z.number().nonnegative(),
  carbs_per_100g: z.number().nonnegative(),
  fats_per_100g: z.number().nonnegative(),
  is_liquid: z.boolean(), // true for drinks/fluids
  created_at: z.coerce.date()
});

export type FoodItem = z.infer<typeof foodItemSchema>;

// Food log entry schema - tracks what user consumed
export const foodLogSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  food_item_id: z.number(),
  portion_size: z.number().positive(), // in grams or ml
  consumed_at: z.coerce.date(),
  // Calculated nutritional values for this specific portion
  calories: z.number().nonnegative(),
  protein: z.number().nonnegative(),
  carbohydrates: z.number().nonnegative(),
  fats: z.number().nonnegative(),
  fluid_volume: z.number().nonnegative() // 0 for solid foods, portion_size for liquids
});

export type FoodLog = z.infer<typeof foodLogSchema>;

// Daily summary schema - aggregated daily totals
export const dailySummarySchema = z.object({
  id: z.number(),
  user_id: z.string(),
  date: z.string(), // YYYY-MM-DD format
  total_calories: z.number().nonnegative(),
  total_protein: z.number().nonnegative(),
  total_carbohydrates: z.number().nonnegative(),
  total_fats: z.number().nonnegative(),
  total_fluids: z.number().nonnegative(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type DailySummary = z.infer<typeof dailySummarySchema>;

// Input schemas for creating/updating records

export const createUserTargetsInputSchema = z.object({
  user_id: z.string(),
  daily_calories: z.number().positive(),
  daily_protein: z.number().positive(),
  daily_carbohydrates: z.number().positive(),
  daily_fats: z.number().positive(),
  daily_fluids: z.number().positive()
});

export type CreateUserTargetsInput = z.infer<typeof createUserTargetsInputSchema>;

export const updateUserTargetsInputSchema = z.object({
  id: z.number(),
  daily_calories: z.number().positive().optional(),
  daily_protein: z.number().positive().optional(),
  daily_carbohydrates: z.number().positive().optional(),
  daily_fats: z.number().positive().optional(),
  daily_fluids: z.number().positive().optional()
});

export type UpdateUserTargetsInput = z.infer<typeof updateUserTargetsInputSchema>;

export const createFoodItemInputSchema = z.object({
  name: z.string().min(1),
  calories_per_100g: z.number().nonnegative(),
  protein_per_100g: z.number().nonnegative(),
  carbs_per_100g: z.number().nonnegative(),
  fats_per_100g: z.number().nonnegative(),
  is_liquid: z.boolean()
});

export type CreateFoodItemInput = z.infer<typeof createFoodItemInputSchema>;

export const logFoodInputSchema = z.object({
  user_id: z.string(),
  food_item_id: z.number(),
  portion_size: z.number().positive() // in grams or ml
});

export type LogFoodInput = z.infer<typeof logFoodInputSchema>;

// Query input schemas
export const getUserTargetsInputSchema = z.object({
  user_id: z.string()
});

export type GetUserTargetsInput = z.infer<typeof getUserTargetsInputSchema>;

export const getFoodLogsInputSchema = z.object({
  user_id: z.string(),
  date: z.string().optional() // YYYY-MM-DD format, defaults to today
});

export type GetFoodLogsInput = z.infer<typeof getFoodLogsInputSchema>;

export const searchFoodItemsInputSchema = z.object({
  query: z.string().min(1)
});

export type SearchFoodItemsInput = z.infer<typeof searchFoodItemsInputSchema>;

export const getDailySummaryInputSchema = z.object({
  user_id: z.string(),
  date: z.string().optional() // YYYY-MM-DD format, defaults to today
});

export type GetDailySummaryInput = z.infer<typeof getDailySummaryInputSchema>;

// Response schemas with progress information
export const dailyProgressSchema = z.object({
  user_targets: userTargetsSchema,
  daily_summary: dailySummarySchema,
  progress: z.object({
    calories: z.object({
      current: z.number(),
      target: z.number(),
      percentage: z.number()
    }),
    protein: z.object({
      current: z.number(),
      target: z.number(),
      percentage: z.number()
    }),
    carbohydrates: z.object({
      current: z.number(),
      target: z.number(),
      percentage: z.number()
    }),
    fats: z.object({
      current: z.number(),
      target: z.number(),
      percentage: z.number()
    }),
    fluids: z.object({
      current: z.number(),
      target: z.number(),
      percentage: z.number()
    })
  }),
  food_logs: z.array(foodLogSchema.extend({
    food_item: foodItemSchema
  }))
});

export type DailyProgress = z.infer<typeof dailyProgressSchema>;