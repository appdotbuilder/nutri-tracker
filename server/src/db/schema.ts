import { serial, text, pgTable, timestamp, numeric, integer, boolean, date, primaryKey } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// User daily targets table
export const userTargetsTable = pgTable('user_targets', {
  id: serial('id').primaryKey(),
  user_id: text('user_id').notNull(),
  daily_calories: numeric('daily_calories', { precision: 8, scale: 2 }).notNull(),
  daily_protein: numeric('daily_protein', { precision: 8, scale: 2 }).notNull(),
  daily_carbohydrates: numeric('daily_carbohydrates', { precision: 8, scale: 2 }).notNull(),
  daily_fats: numeric('daily_fats', { precision: 8, scale: 2 }).notNull(),
  daily_fluids: numeric('daily_fluids', { precision: 8, scale: 2 }).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Food items master table with nutritional info per 100g
export const foodItemsTable = pgTable('food_items', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  calories_per_100g: numeric('calories_per_100g', { precision: 8, scale: 2 }).notNull(),
  protein_per_100g: numeric('protein_per_100g', { precision: 8, scale: 2 }).notNull(),
  carbs_per_100g: numeric('carbs_per_100g', { precision: 8, scale: 2 }).notNull(),
  fats_per_100g: numeric('fats_per_100g', { precision: 8, scale: 2 }).notNull(),
  is_liquid: boolean('is_liquid').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Food log entries - what users consumed
export const foodLogsTable = pgTable('food_logs', {
  id: serial('id').primaryKey(),
  user_id: text('user_id').notNull(),
  food_item_id: integer('food_item_id').notNull(),
  portion_size: numeric('portion_size', { precision: 8, scale: 2 }).notNull(),
  consumed_at: timestamp('consumed_at').defaultNow().notNull(),
  // Calculated nutritional values for this specific portion
  calories: numeric('calories', { precision: 8, scale: 2 }).notNull(),
  protein: numeric('protein', { precision: 8, scale: 2 }).notNull(),
  carbohydrates: numeric('carbohydrates', { precision: 8, scale: 2 }).notNull(),
  fats: numeric('fats', { precision: 8, scale: 2 }).notNull(),
  fluid_volume: numeric('fluid_volume', { precision: 8, scale: 2 }).notNull()
});

// Daily summaries for quick access to aggregated data
export const dailySummariesTable = pgTable('daily_summaries', {
  id: serial('id').primaryKey(),
  user_id: text('user_id').notNull(),
  date: text('date').notNull(), // YYYY-MM-DD format
  total_calories: numeric('total_calories', { precision: 8, scale: 2 }).notNull(),
  total_protein: numeric('total_protein', { precision: 8, scale: 2 }).notNull(),
  total_carbohydrates: numeric('total_carbohydrates', { precision: 8, scale: 2 }).notNull(),
  total_fats: numeric('total_fats', { precision: 8, scale: 2 }).notNull(),
  total_fluids: numeric('total_fluids', { precision: 8, scale: 2 }).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
}, (table) => {
  return {
    // Composite unique constraint to ensure one summary per user per date
    userDateKey: primaryKey({ columns: [table.user_id, table.date] })
  };
});

// Relations for query building
export const userTargetsRelations = relations(userTargetsTable, ({ many }) => ({
  foodLogs: many(foodLogsTable),
  dailySummaries: many(dailySummariesTable)
}));

export const foodItemsRelations = relations(foodItemsTable, ({ many }) => ({
  foodLogs: many(foodLogsTable)
}));

export const foodLogsRelations = relations(foodLogsTable, ({ one }) => ({
  foodItem: one(foodItemsTable, {
    fields: [foodLogsTable.food_item_id],
    references: [foodItemsTable.id]
  }),
  userTargets: one(userTargetsTable, {
    fields: [foodLogsTable.user_id],
    references: [userTargetsTable.user_id]
  })
}));

export const dailySummariesRelations = relations(dailySummariesTable, ({ one }) => ({
  userTargets: one(userTargetsTable, {
    fields: [dailySummariesTable.user_id],
    references: [userTargetsTable.user_id]
  })
}));

// TypeScript types for the table schemas
export type UserTargets = typeof userTargetsTable.$inferSelect;
export type NewUserTargets = typeof userTargetsTable.$inferInsert;

export type FoodItem = typeof foodItemsTable.$inferSelect;
export type NewFoodItem = typeof foodItemsTable.$inferInsert;

export type FoodLog = typeof foodLogsTable.$inferSelect;
export type NewFoodLog = typeof foodLogsTable.$inferInsert;

export type DailySummary = typeof dailySummariesTable.$inferSelect;
export type NewDailySummary = typeof dailySummariesTable.$inferInsert;

// Export all tables for relation queries
export const tables = {
  userTargets: userTargetsTable,
  foodItems: foodItemsTable,
  foodLogs: foodLogsTable,
  dailySummaries: dailySummariesTable
};