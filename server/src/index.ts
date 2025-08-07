import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';

// Import schemas
import { 
  createUserTargetsInputSchema,
  getUserTargetsInputSchema,
  updateUserTargetsInputSchema,
  createFoodItemInputSchema,
  searchFoodItemsInputSchema,
  logFoodInputSchema,
  getFoodLogsInputSchema,
  getDailySummaryInputSchema
} from './schema';

// Import handlers
import { createUserTargets } from './handlers/create_user_targets';
import { getUserTargets } from './handlers/get_user_targets';
import { updateUserTargets } from './handlers/update_user_targets';
import { createFoodItem } from './handlers/create_food_item';
import { searchFoodItems } from './handlers/search_food_items';
import { logFood } from './handlers/log_food';
import { getFoodLogs } from './handlers/get_food_logs';
import { getDailySummary } from './handlers/get_daily_summary';
import { getDailyProgress } from './handlers/get_daily_progress';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // User targets management
  createUserTargets: publicProcedure
    .input(createUserTargetsInputSchema)
    .mutation(({ input }) => createUserTargets(input)),

  getUserTargets: publicProcedure
    .input(getUserTargetsInputSchema)
    .query(({ input }) => getUserTargets(input)),

  updateUserTargets: publicProcedure
    .input(updateUserTargetsInputSchema)
    .mutation(({ input }) => updateUserTargets(input)),

  // Food items management
  createFoodItem: publicProcedure
    .input(createFoodItemInputSchema)
    .mutation(({ input }) => createFoodItem(input)),

  searchFoodItems: publicProcedure
    .input(searchFoodItemsInputSchema)
    .query(({ input }) => searchFoodItems(input)),

  // Food logging
  logFood: publicProcedure
    .input(logFoodInputSchema)
    .mutation(({ input }) => logFood(input)),

  getFoodLogs: publicProcedure
    .input(getFoodLogsInputSchema)
    .query(({ input }) => getFoodLogs(input)),

  // Daily summaries and progress
  getDailySummary: publicProcedure
    .input(getDailySummaryInputSchema)
    .query(({ input }) => getDailySummary(input)),

  getDailyProgress: publicProcedure
    .input(getDailySummaryInputSchema)
    .query(({ input }) => getDailyProgress(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`Diet Tracking TRPC server listening at port: ${port}`);
}

start();