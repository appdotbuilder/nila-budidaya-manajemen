import { z } from 'zod';

// User roles enum
export const userRoleSchema = z.enum(['ADMINISTRATOR', 'EMPLOYEE_1', 'EMPLOYEE_2']);
export type UserRole = z.infer<typeof userRoleSchema>;

// User schema
export const userSchema = z.object({
  id: z.number(),
  username: z.string(),
  password_hash: z.string(),
  role: userRoleSchema,
  created_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

export const createUserInputSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(6),
  role: userRoleSchema
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

export const updateUserInputSchema = z.object({
  id: z.number(),
  username: z.string().min(1).optional(),
  password: z.string().min(6).optional(),
  role: userRoleSchema.optional()
});

export type UpdateUserInput = z.infer<typeof updateUserInputSchema>;

// Login schema
export const loginInputSchema = z.object({
  username: z.string(),
  password: z.string()
});

export type LoginInput = z.infer<typeof loginInputSchema>;

// Fish pond schema
export const fishPondSchema = z.object({
  id: z.number(),
  name: z.string(),
  location: z.string().nullable(),
  size_m2: z.number().nullable(),
  depth_m: z.number().nullable(),
  created_at: z.coerce.date()
});

export type FishPond = z.infer<typeof fishPondSchema>;

export const createFishPondInputSchema = z.object({
  name: z.string().min(1),
  location: z.string().nullable(),
  size_m2: z.number().positive().nullable(),
  depth_m: z.number().positive().nullable()
});

export type CreateFishPondInput = z.infer<typeof createFishPondInputSchema>;

export const updateFishPondInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1).optional(),
  location: z.string().nullable().optional(),
  size_m2: z.number().positive().nullable().optional(),
  depth_m: z.number().positive().nullable().optional()
});

export type UpdateFishPondInput = z.infer<typeof updateFishPondInputSchema>;

// Fish stock schema
export const fishStockSchema = z.object({
  id: z.number(),
  pond_id: z.number(),
  fish_count: z.number().int(),
  estimated_biomass_kg: z.number(),
  price_per_kg: z.number(),
  seed_entry_date: z.coerce.date(),
  harvest_date: z.coerce.date().nullable(),
  fish_size: z.string().nullable(),
  is_active: z.boolean(),
  created_at: z.coerce.date()
});

export type FishStock = z.infer<typeof fishStockSchema>;

export const createFishStockInputSchema = z.object({
  pond_id: z.number(),
  fish_count: z.number().int().positive(),
  estimated_biomass_kg: z.number().positive(),
  price_per_kg: z.number().positive(),
  seed_entry_date: z.coerce.date(),
  harvest_date: z.coerce.date().nullable(),
  fish_size: z.string().nullable()
});

export type CreateFishStockInput = z.infer<typeof createFishStockInputSchema>;

export const updateFishStockInputSchema = z.object({
  id: z.number(),
  fish_count: z.number().int().positive().optional(),
  estimated_biomass_kg: z.number().positive().optional(),
  price_per_kg: z.number().positive().optional(),
  harvest_date: z.coerce.date().nullable().optional(),
  fish_size: z.string().nullable().optional(),
  is_active: z.boolean().optional()
});

export type UpdateFishStockInput = z.infer<typeof updateFishStockInputSchema>;

// Customer schema
export const customerSchema = z.object({
  id: z.number(),
  name: z.string(),
  phone: z.string(),
  total_accumulated_purchases: z.number(),
  created_at: z.coerce.date()
});

export type Customer = z.infer<typeof customerSchema>;

export const createCustomerInputSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(1),
  total_accumulated_purchases: z.number().nonnegative().default(0)
});

export type CreateCustomerInput = z.infer<typeof createCustomerInputSchema>;

export const updateCustomerInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1).optional(),
  phone: z.string().min(1).optional(),
  total_accumulated_purchases: z.number().nonnegative().optional()
});

export type UpdateCustomerInput = z.infer<typeof updateCustomerInputSchema>;

// Fish feed inventory schema
export const fishFeedInventorySchema = z.object({
  id: z.number(),
  feed_type: z.string(),
  stock_bags_30kg: z.number().int(),
  purchase_date: z.coerce.date(),
  expiry_date: z.coerce.date().nullable(),
  price_per_bag: z.number(),
  created_at: z.coerce.date()
});

export type FishFeedInventory = z.infer<typeof fishFeedInventorySchema>;

export const createFishFeedInventoryInputSchema = z.object({
  feed_type: z.string().min(1),
  stock_bags_30kg: z.number().int().nonnegative(),
  purchase_date: z.coerce.date(),
  expiry_date: z.coerce.date().nullable(),
  price_per_bag: z.number().positive()
});

export type CreateFishFeedInventoryInput = z.infer<typeof createFishFeedInventoryInputSchema>;

export const updateFishFeedInventoryInputSchema = z.object({
  id: z.number(),
  feed_type: z.string().min(1).optional(),
  stock_bags_30kg: z.number().int().nonnegative().optional(),
  expiry_date: z.coerce.date().nullable().optional(),
  price_per_bag: z.number().positive().optional()
});

export type UpdateFishFeedInventoryInput = z.infer<typeof updateFishFeedInventoryInputSchema>;

// Additional materials category enum
export const materialCategorySchema = z.enum(['PROBIOTIC', 'VITAMIN', 'SALT', 'PREBIOTIC', 'MEDICATION']);
export type MaterialCategory = z.infer<typeof materialCategorySchema>;

// Additional materials inventory schema
export const additionalMaterialsInventorySchema = z.object({
  id: z.number(),
  material_name: z.string(),
  category: materialCategorySchema,
  unit: z.string(),
  stock_quantity: z.number(),
  purchase_date: z.coerce.date(),
  expiry_date: z.coerce.date().nullable(),
  price_per_unit: z.number(),
  created_at: z.coerce.date()
});

export type AdditionalMaterialsInventory = z.infer<typeof additionalMaterialsInventorySchema>;

export const createAdditionalMaterialsInventoryInputSchema = z.object({
  material_name: z.string().min(1),
  category: materialCategorySchema,
  unit: z.string().min(1),
  stock_quantity: z.number().nonnegative(),
  purchase_date: z.coerce.date(),
  expiry_date: z.coerce.date().nullable(),
  price_per_unit: z.number().positive()
});

export type CreateAdditionalMaterialsInventoryInput = z.infer<typeof createAdditionalMaterialsInventoryInputSchema>;

export const updateAdditionalMaterialsInventoryInputSchema = z.object({
  id: z.number(),
  material_name: z.string().min(1).optional(),
  category: materialCategorySchema.optional(),
  unit: z.string().min(1).optional(),
  stock_quantity: z.number().nonnegative().optional(),
  expiry_date: z.coerce.date().nullable().optional(),
  price_per_unit: z.number().positive().optional()
});

export type UpdateAdditionalMaterialsInventoryInput = z.infer<typeof updateAdditionalMaterialsInventoryInputSchema>;

// Daily pond treatment schema
export const dailyPondTreatmentSchema = z.object({
  id: z.number(),
  pond_id: z.number(),
  date: z.coerce.date(),
  feeding_portion: z.number().nullable(),
  feed_type: z.string().nullable(),
  water_treatment_type: z.string().nullable(),
  water_treatment_amount: z.number().nullable(),
  ph_level: z.number().nullable(),
  temperature_c: z.number().nullable(),
  ammonia_level: z.number().nullable(),
  dissolved_oxygen: z.number().nullable(),
  fish_behavior: z.string().nullable(),
  fish_physical_condition: z.string().nullable(),
  daily_mortality: z.number().int().nullable(),
  created_at: z.coerce.date()
});

export type DailyPondTreatment = z.infer<typeof dailyPondTreatmentSchema>;

export const createDailyPondTreatmentInputSchema = z.object({
  pond_id: z.number(),
  date: z.coerce.date(),
  feeding_portion: z.number().positive().nullable(),
  feed_type: z.string().nullable(),
  water_treatment_type: z.string().nullable(),
  water_treatment_amount: z.number().positive().nullable(),
  ph_level: z.number().min(0).max(14).nullable(),
  temperature_c: z.number().nullable(),
  ammonia_level: z.number().nonnegative().nullable(),
  dissolved_oxygen: z.number().nonnegative().nullable(),
  fish_behavior: z.string().nullable(),
  fish_physical_condition: z.string().nullable(),
  daily_mortality: z.number().int().nonnegative().nullable()
});

export type CreateDailyPondTreatmentInput = z.infer<typeof createDailyPondTreatmentInputSchema>;

export const updateDailyPondTreatmentInputSchema = z.object({
  id: z.number(),
  feeding_portion: z.number().positive().nullable().optional(),
  feed_type: z.string().nullable().optional(),
  water_treatment_type: z.string().nullable().optional(),
  water_treatment_amount: z.number().positive().nullable().optional(),
  ph_level: z.number().min(0).max(14).nullable().optional(),
  temperature_c: z.number().nullable().optional(),
  ammonia_level: z.number().nonnegative().nullable().optional(),
  dissolved_oxygen: z.number().nonnegative().nullable().optional(),
  fish_behavior: z.string().nullable().optional(),
  fish_physical_condition: z.string().nullable().optional(),
  daily_mortality: z.number().int().nonnegative().nullable().optional()
});

export type UpdateDailyPondTreatmentInput = z.infer<typeof updateDailyPondTreatmentInputSchema>;

// Sales/Order schema
export const salesOrderSchema = z.object({
  id: z.number(),
  customer_id: z.number(),
  fish_stock_id: z.number(),
  quantity_kg: z.number(),
  price_per_kg: z.number(),
  total_amount: z.number(),
  order_date: z.coerce.date(),
  created_at: z.coerce.date()
});

export type SalesOrder = z.infer<typeof salesOrderSchema>;

export const createSalesOrderInputSchema = z.object({
  customer_id: z.number(),
  fish_stock_id: z.number(),
  quantity_kg: z.number().positive(),
  price_per_kg: z.number().positive()
});

export type CreateSalesOrderInput = z.infer<typeof createSalesOrderInputSchema>;

// Query parameters
export const paginationSchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(10)
});

export type PaginationParams = z.infer<typeof paginationSchema>;

export const dateRangeSchema = z.object({
  start_date: z.coerce.date().optional(),
  end_date: z.coerce.date().optional()
});

export type DateRangeParams = z.infer<typeof dateRangeSchema>;