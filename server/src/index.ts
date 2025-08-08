import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import {
  loginInputSchema,
  createUserInputSchema,
  updateUserInputSchema,
  createFishPondInputSchema,
  updateFishPondInputSchema,
  createFishStockInputSchema,
  updateFishStockInputSchema,
  createCustomerInputSchema,
  updateCustomerInputSchema,
  createFishFeedInventoryInputSchema,
  updateFishFeedInventoryInputSchema,
  createAdditionalMaterialsInventoryInputSchema,
  updateAdditionalMaterialsInventoryInputSchema,
  createDailyPondTreatmentInputSchema,
  updateDailyPondTreatmentInputSchema,
  createSalesOrderInputSchema,
  materialCategorySchema,
  dateRangeSchema,
  paginationSchema
} from './schema';

// Import handlers
import { login, validateToken } from './handlers/auth';
import { createUser, getUsers, getUserById, updateUser, deleteUser } from './handlers/user';
import { createFishPond, getFishPonds, getFishPondById, updateFishPond, deleteFishPond } from './handlers/fish-pond';
import { 
  createFishStock, 
  getFishStocks, 
  getFishStockById, 
  getFishStocksByPondId, 
  getActiveFishStocks, 
  updateFishStock, 
  deleteFishStock 
} from './handlers/fish-stock';
import { 
  createCustomer, 
  getCustomers, 
  getCustomerById, 
  updateCustomer, 
  deleteCustomer, 
  updateCustomerPurchaseTotal 
} from './handlers/customer';
import { 
  createFishFeedInventory, 
  getFishFeedInventories, 
  getFishFeedInventoryById, 
  getFishFeedInventoryByType, 
  getExpiringSoonFishFeed, 
  updateFishFeedInventory, 
  deleteFishFeedInventory, 
  updateFishFeedStock 
} from './handlers/fish-feed-inventory';
import { 
  createAdditionalMaterialsInventory, 
  getAdditionalMaterialsInventories, 
  getAdditionalMaterialsInventoryById, 
  getAdditionalMaterialsInventoryByCategory, 
  getExpiringSoonAdditionalMaterials, 
  updateAdditionalMaterialsInventory, 
  deleteAdditionalMaterialsInventory, 
  updateAdditionalMaterialsStock 
} from './handlers/additional-materials-inventory';
import { 
  createDailyPondTreatment, 
  getDailyPondTreatments, 
  getDailyPondTreatmentById, 
  getDailyPondTreatmentsByPondId, 
  getDailyPondTreatmentsByDateRange, 
  updateDailyPondTreatment, 
  deleteDailyPondTreatment 
} from './handlers/daily-pond-treatment';
import { 
  createSalesOrder, 
  getSalesOrders, 
  getSalesOrderById, 
  getSalesOrdersByCustomerId, 
  getSalesOrdersByFishStockId, 
  deleteSalesOrder 
} from './handlers/sales-order';
import { 
  getStockReport, 
  getCustomerReport, 
  getPondProductivityReport, 
  getExpiryReport 
} from './handlers/reports';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Authentication
  auth: router({
    login: publicProcedure
      .input(loginInputSchema)
      .mutation(({ input }) => login(input)),
    
    validateToken: publicProcedure
      .input(z.object({ token: z.string() }))
      .query(({ input }) => validateToken(input.token)),
  }),

  // Users
  users: router({
    create: publicProcedure
      .input(createUserInputSchema)
      .mutation(({ input }) => createUser(input)),
    
    getAll: publicProcedure
      .query(() => getUsers()),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getUserById(input.id)),
    
    update: publicProcedure
      .input(updateUserInputSchema)
      .mutation(({ input }) => updateUser(input)),
    
    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => deleteUser(input.id)),
  }),

  // Fish Ponds
  fishPonds: router({
    create: publicProcedure
      .input(createFishPondInputSchema)
      .mutation(({ input }) => createFishPond(input)),
    
    getAll: publicProcedure
      .query(() => getFishPonds()),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getFishPondById(input.id)),
    
    update: publicProcedure
      .input(updateFishPondInputSchema)
      .mutation(({ input }) => updateFishPond(input)),
    
    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => deleteFishPond(input.id)),
  }),

  // Fish Stocks
  fishStocks: router({
    create: publicProcedure
      .input(createFishStockInputSchema)
      .mutation(({ input }) => createFishStock(input)),
    
    getAll: publicProcedure
      .query(() => getFishStocks()),
    
    getActive: publicProcedure
      .query(() => getActiveFishStocks()),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getFishStockById(input.id)),
    
    getByPondId: publicProcedure
      .input(z.object({ pondId: z.number() }))
      .query(({ input }) => getFishStocksByPondId(input.pondId)),
    
    update: publicProcedure
      .input(updateFishStockInputSchema)
      .mutation(({ input }) => updateFishStock(input)),
    
    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => deleteFishStock(input.id)),
  }),

  // Customers
  customers: router({
    create: publicProcedure
      .input(createCustomerInputSchema)
      .mutation(({ input }) => createCustomer(input)),
    
    getAll: publicProcedure
      .query(() => getCustomers()),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getCustomerById(input.id)),
    
    update: publicProcedure
      .input(updateCustomerInputSchema)
      .mutation(({ input }) => updateCustomer(input)),
    
    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => deleteCustomer(input.id)),
    
    updatePurchaseTotal: publicProcedure
      .input(z.object({ customerId: z.number(), additionalAmount: z.number() }))
      .mutation(({ input }) => updateCustomerPurchaseTotal(input.customerId, input.additionalAmount)),
  }),

  // Fish Feed Inventory
  fishFeedInventory: router({
    create: publicProcedure
      .input(createFishFeedInventoryInputSchema)
      .mutation(({ input }) => createFishFeedInventory(input)),
    
    getAll: publicProcedure
      .query(() => getFishFeedInventories()),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getFishFeedInventoryById(input.id)),
    
    getByType: publicProcedure
      .input(z.object({ feedType: z.string() }))
      .query(({ input }) => getFishFeedInventoryByType(input.feedType)),
    
    getExpiringSoon: publicProcedure
      .input(z.object({ daysAhead: z.number().default(30) }))
      .query(({ input }) => getExpiringSoonFishFeed(input.daysAhead)),
    
    update: publicProcedure
      .input(updateFishFeedInventoryInputSchema)
      .mutation(({ input }) => updateFishFeedInventory(input)),
    
    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => deleteFishFeedInventory(input.id)),
    
    updateStock: publicProcedure
      .input(z.object({ id: z.number(), stockChange: z.number() }))
      .mutation(({ input }) => updateFishFeedStock(input.id, input.stockChange)),
  }),

  // Additional Materials Inventory
  additionalMaterialsInventory: router({
    create: publicProcedure
      .input(createAdditionalMaterialsInventoryInputSchema)
      .mutation(({ input }) => createAdditionalMaterialsInventory(input)),
    
    getAll: publicProcedure
      .query(() => getAdditionalMaterialsInventories()),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getAdditionalMaterialsInventoryById(input.id)),
    
    getByCategory: publicProcedure
      .input(z.object({ category: materialCategorySchema }))
      .query(({ input }) => getAdditionalMaterialsInventoryByCategory(input.category)),
    
    getExpiringSoon: publicProcedure
      .input(z.object({ daysAhead: z.number().default(30) }))
      .query(({ input }) => getExpiringSoonAdditionalMaterials(input.daysAhead)),
    
    update: publicProcedure
      .input(updateAdditionalMaterialsInventoryInputSchema)
      .mutation(({ input }) => updateAdditionalMaterialsInventory(input)),
    
    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => deleteAdditionalMaterialsInventory(input.id)),
    
    updateStock: publicProcedure
      .input(z.object({ id: z.number(), stockChange: z.number() }))
      .mutation(({ input }) => updateAdditionalMaterialsStock(input.id, input.stockChange)),
  }),

  // Daily Pond Treatments
  dailyPondTreatments: router({
    create: publicProcedure
      .input(createDailyPondTreatmentInputSchema)
      .mutation(({ input }) => createDailyPondTreatment(input)),
    
    getAll: publicProcedure
      .query(() => getDailyPondTreatments()),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getDailyPondTreatmentById(input.id)),
    
    getByPondId: publicProcedure
      .input(z.object({ 
        pondId: z.number(), 
        dateRange: dateRangeSchema.optional() 
      }))
      .query(({ input }) => getDailyPondTreatmentsByPondId(input.pondId, input.dateRange)),
    
    getByDateRange: publicProcedure
      .input(dateRangeSchema)
      .query(({ input }) => getDailyPondTreatmentsByDateRange(input)),
    
    update: publicProcedure
      .input(updateDailyPondTreatmentInputSchema)
      .mutation(({ input }) => updateDailyPondTreatment(input)),
    
    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => deleteDailyPondTreatment(input.id)),
  }),

  // Sales Orders
  salesOrders: router({
    create: publicProcedure
      .input(createSalesOrderInputSchema)
      .mutation(({ input }) => createSalesOrder(input)),
    
    getAll: publicProcedure
      .query(() => getSalesOrders()),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => getSalesOrderById(input.id)),
    
    getByCustomerId: publicProcedure
      .input(z.object({ customerId: z.number() }))
      .query(({ input }) => getSalesOrdersByCustomerId(input.customerId)),
    
    getByFishStockId: publicProcedure
      .input(z.object({ fishStockId: z.number() }))
      .query(({ input }) => getSalesOrdersByFishStockId(input.fishStockId)),
    
    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => deleteSalesOrder(input.id)),
  }),

  // Reports
  reports: router({
    stock: publicProcedure
      .query(() => getStockReport()),
    
    customers: publicProcedure
      .query(() => getCustomerReport()),
    
    pondProductivity: publicProcedure
      .query(() => getPondProductivityReport()),
    
    expiry: publicProcedure
      .input(z.object({ daysAhead: z.number().default(30) }))
      .query(({ input }) => getExpiryReport(input.daysAhead)),
  }),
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
  console.log(`Fish Farm Management TRPC server listening at port: ${port}`);
}

start();