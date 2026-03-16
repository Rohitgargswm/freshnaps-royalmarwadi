import { InventoryRepository, SupplierRepository, PurchaseOrderRepository } from '../repositories/index.js';
import AppError from '../utils/AppError.js';

const inventoryRepo = new InventoryRepository();
const supplierRepo = new SupplierRepository();
const poRepo = new PurchaseOrderRepository();

// ── Inventory ───────────────────────────────────
export const getAllInventory = async (query = {}) => {
  const { page = 1, limit = 20, status, search } = query;
  const filter = {};
  if (status) filter.status = status;
  if (search) filter.sku = { $regex: search, $options: 'i' };

  const skip = (Number(page) - 1) * Number(limit);

  const [items, total] = await Promise.all([
    inventoryRepo.findAll(filter, { limit: Number(limit), skip, populate: 'product', sort: '-updatedAt' }),
    inventoryRepo.count(filter),
  ]);

  return {
    items,
    pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
  };
};

export const getLowStockAlerts = async () => {
  return inventoryRepo.findLowStock();
};

export const updateInventory = async (id, data) => {
  const item = await inventoryRepo.updateById(id, data);
  if (!item) throw new AppError('Inventory item not found', 404);
  return item;
};

export const getInventoryStats = async () => {
  const items = await inventoryRepo.findAll({ status: 'active' }, { populate: 'product' });

  const totalSkus = items.length;
  const lowStockAlerts = items.filter(i => i.needsReorder).length;
  const totalValuation = items.reduce((sum, i) => sum + (i.stockLevel * (i.costPrice || 0)), 0);
  const criticalStock = items.filter(i => i.stockLevel === 0).length;

  return { totalSkus, lowStockAlerts, totalValuation, criticalStock };
};

// ── Suppliers ───────────────────────────────────
export const getAllSuppliers = async (query = {}) => {
  const { page = 1, limit = 20 } = query;
  const skip = (Number(page) - 1) * Number(limit);

  const [suppliers, total] = await Promise.all([
    supplierRepo.findAll({ isActive: true }, { limit: Number(limit), skip, populate: 'brands' }),
    supplierRepo.count({ isActive: true }),
  ]);

  return { suppliers, pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) } };
};

export const createSupplier = async (data) => {
  return supplierRepo.create(data);
};

export const updateSupplier = async (id, data) => {
  const supplier = await supplierRepo.updateById(id, data);
  if (!supplier) throw new AppError('Supplier not found', 404);
  return supplier;
};

export const deleteSupplier = async (id) => {
  const supplier = await supplierRepo.deleteById(id);
  if (!supplier) throw new AppError('Supplier not found', 404);
  return supplier;
};

// ── Purchase Orders ─────────────────────────────
export const getAllPurchaseOrders = async (query = {}) => {
  const { page = 1, limit = 20, status } = query;
  const filter = {};
  if (status) filter.status = status;

  const skip = (Number(page) - 1) * Number(limit);

  const [orders, total] = await Promise.all([
    poRepo.findAll(filter, { limit: Number(limit), skip, populate: 'supplier items.product createdBy', sort: '-createdAt' }),
    poRepo.count(filter),
  ]);

  return { orders, pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) } };
};

export const createPurchaseOrder = async (userId, data) => {
  const totalAmount = data.items.reduce((sum, item) => {
    item.totalCost = item.quantity * item.unitCost;
    return sum + item.totalCost;
  }, 0);

  return poRepo.create({ ...data, totalAmount, createdBy: userId });
};

export const updatePurchaseOrderStatus = async (id, status) => {
  const po = await poRepo.findById(id);
  if (!po) throw new AppError('Purchase order not found', 404);
  po.status = status;
  if (status === 'received') po.receivedDate = new Date();
  await po.save();
  return po;
};
