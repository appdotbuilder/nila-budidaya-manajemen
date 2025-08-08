import { serial, text, pgTable, timestamp, numeric, integer, boolean, pgEnum, date } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const userRoleEnum = pgEnum('user_role', ['ADMINISTRATOR', 'EMPLOYEE_1', 'EMPLOYEE_2']);
export const materialCategoryEnum = pgEnum('material_category', ['PROBIOTIC', 'VITAMIN', 'SALT', 'PREBIOTIC', 'MEDICATION']);

// Users table
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  password_hash: text('password_hash').notNull(),
  role: userRoleEnum('role').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Fish ponds table
export const fishPondsTable = pgTable('fish_ponds', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  location: text('location'),
  size_m2: numeric('size_m2', { precision: 10, scale: 2 }),
  depth_m: numeric('depth_m', { precision: 5, scale: 2 }),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Fish stocks table
export const fishStocksTable = pgTable('fish_stocks', {
  id: serial('id').primaryKey(),
  pond_id: integer('pond_id').notNull().references(() => fishPondsTable.id),
  fish_count: integer('fish_count').notNull(),
  estimated_biomass_kg: numeric('estimated_biomass_kg', { precision: 10, scale: 2 }).notNull(),
  price_per_kg: numeric('price_per_kg', { precision: 10, scale: 2 }).notNull(),
  seed_entry_date: date('seed_entry_date').notNull(),
  harvest_date: date('harvest_date'),
  fish_size: text('fish_size'),
  is_active: boolean('is_active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Customers table
export const customersTable = pgTable('customers', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  total_accumulated_purchases: numeric('total_accumulated_purchases', { precision: 15, scale: 2 }).default('0').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Fish feed inventory table
export const fishFeedInventoryTable = pgTable('fish_feed_inventory', {
  id: serial('id').primaryKey(),
  feed_type: text('feed_type').notNull(),
  stock_bags_30kg: integer('stock_bags_30kg').notNull(),
  purchase_date: date('purchase_date').notNull(),
  expiry_date: date('expiry_date'),
  price_per_bag: numeric('price_per_bag', { precision: 10, scale: 2 }).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Additional materials inventory table
export const additionalMaterialsInventoryTable = pgTable('additional_materials_inventory', {
  id: serial('id').primaryKey(),
  material_name: text('material_name').notNull(),
  category: materialCategoryEnum('category').notNull(),
  unit: text('unit').notNull(),
  stock_quantity: numeric('stock_quantity', { precision: 10, scale: 2 }).notNull(),
  purchase_date: date('purchase_date').notNull(),
  expiry_date: date('expiry_date'),
  price_per_unit: numeric('price_per_unit', { precision: 10, scale: 2 }).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Daily pond treatments table
export const dailyPondTreatmentsTable = pgTable('daily_pond_treatments', {
  id: serial('id').primaryKey(),
  pond_id: integer('pond_id').notNull().references(() => fishPondsTable.id),
  date: date('date').notNull(),
  feeding_portion: numeric('feeding_portion', { precision: 8, scale: 2 }),
  feed_type: text('feed_type'),
  water_treatment_type: text('water_treatment_type'),
  water_treatment_amount: numeric('water_treatment_amount', { precision: 8, scale: 2 }),
  ph_level: numeric('ph_level', { precision: 4, scale: 2 }),
  temperature_c: numeric('temperature_c', { precision: 5, scale: 2 }),
  ammonia_level: numeric('ammonia_level', { precision: 8, scale: 4 }),
  dissolved_oxygen: numeric('dissolved_oxygen', { precision: 6, scale: 2 }),
  fish_behavior: text('fish_behavior'),
  fish_physical_condition: text('fish_physical_condition'),
  daily_mortality: integer('daily_mortality'),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Sales orders table
export const salesOrdersTable = pgTable('sales_orders', {
  id: serial('id').primaryKey(),
  customer_id: integer('customer_id').notNull().references(() => customersTable.id),
  fish_stock_id: integer('fish_stock_id').notNull().references(() => fishStocksTable.id),
  quantity_kg: numeric('quantity_kg', { precision: 10, scale: 2 }).notNull(),
  price_per_kg: numeric('price_per_kg', { precision: 10, scale: 2 }).notNull(),
  total_amount: numeric('total_amount', { precision: 15, scale: 2 }).notNull(),
  order_date: date('order_date').defaultNow().notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Relations
export const fishPondsRelations = relations(fishPondsTable, ({ many }) => ({
  fishStocks: many(fishStocksTable),
  dailyTreatments: many(dailyPondTreatmentsTable),
}));

export const fishStocksRelations = relations(fishStocksTable, ({ one, many }) => ({
  pond: one(fishPondsTable, {
    fields: [fishStocksTable.pond_id],
    references: [fishPondsTable.id],
  }),
  salesOrders: many(salesOrdersTable),
}));

export const customersRelations = relations(customersTable, ({ many }) => ({
  salesOrders: many(salesOrdersTable),
}));

export const salesOrdersRelations = relations(salesOrdersTable, ({ one }) => ({
  customer: one(customersTable, {
    fields: [salesOrdersTable.customer_id],
    references: [customersTable.id],
  }),
  fishStock: one(fishStocksTable, {
    fields: [salesOrdersTable.fish_stock_id],
    references: [fishStocksTable.id],
  }),
}));

export const dailyPondTreatmentsRelations = relations(dailyPondTreatmentsTable, ({ one }) => ({
  pond: one(fishPondsTable, {
    fields: [dailyPondTreatmentsTable.pond_id],
    references: [fishPondsTable.id],
  }),
}));

// Export all tables for relation queries
export const tables = {
  users: usersTable,
  fishPonds: fishPondsTable,
  fishStocks: fishStocksTable,
  customers: customersTable,
  fishFeedInventory: fishFeedInventoryTable,
  additionalMaterialsInventory: additionalMaterialsInventoryTable,
  dailyPondTreatments: dailyPondTreatmentsTable,
  salesOrders: salesOrdersTable,
};

// TypeScript types for the table schemas
export type User = typeof usersTable.$inferSelect;
export type NewUser = typeof usersTable.$inferInsert;

export type FishPond = typeof fishPondsTable.$inferSelect;
export type NewFishPond = typeof fishPondsTable.$inferInsert;

export type FishStock = typeof fishStocksTable.$inferSelect;
export type NewFishStock = typeof fishStocksTable.$inferInsert;

export type Customer = typeof customersTable.$inferSelect;
export type NewCustomer = typeof customersTable.$inferInsert;

export type FishFeedInventory = typeof fishFeedInventoryTable.$inferSelect;
export type NewFishFeedInventory = typeof fishFeedInventoryTable.$inferInsert;

export type AdditionalMaterialsInventory = typeof additionalMaterialsInventoryTable.$inferSelect;
export type NewAdditionalMaterialsInventory = typeof additionalMaterialsInventoryTable.$inferInsert;

export type DailyPondTreatment = typeof dailyPondTreatmentsTable.$inferSelect;
export type NewDailyPondTreatment = typeof dailyPondTreatmentsTable.$inferInsert;

export type SalesOrder = typeof salesOrdersTable.$inferSelect;
export type NewSalesOrder = typeof salesOrdersTable.$inferInsert;