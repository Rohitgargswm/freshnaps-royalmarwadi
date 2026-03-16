import * as adminService from '../services/admin.service.js';

// ── Inventory ───────────────────────────────────
export const getInventory = async (req, res, next) => {
  try {
    const result = await adminService.getAllInventory(req.query);
    res.json({ success: true, data: result });
  } catch (error) { next(error); }
};

export const getLowStockAlerts = async (req, res, next) => {
  try {
    const alerts = await adminService.getLowStockAlerts();
    res.json({ success: true, data: alerts });
  } catch (error) { next(error); }
};

export const updateInventory = async (req, res, next) => {
  try {
    const item = await adminService.updateInventory(req.params.id, req.body);
    res.json({ success: true, data: item });
  } catch (error) { next(error); }
};

export const getInventoryStats = async (req, res, next) => {
  try {
    const stats = await adminService.getInventoryStats();
    res.json({ success: true, data: stats });
  } catch (error) { next(error); }
};

// ── Suppliers ───────────────────────────────────
export const getSuppliers = async (req, res, next) => {
  try {
    const result = await adminService.getAllSuppliers(req.query);
    res.json({ success: true, data: result });
  } catch (error) { next(error); }
};

export const createSupplier = async (req, res, next) => {
  try {
    const supplier = await adminService.createSupplier(req.body);
    res.status(201).json({ success: true, data: supplier });
  } catch (error) { next(error); }
};

export const updateSupplier = async (req, res, next) => {
  try {
    const supplier = await adminService.updateSupplier(req.params.id, req.body);
    res.json({ success: true, data: supplier });
  } catch (error) { next(error); }
};

export const deleteSupplier = async (req, res, next) => {
  try {
    await adminService.deleteSupplier(req.params.id);
    res.json({ success: true, message: 'Supplier deleted' });
  } catch (error) { next(error); }
};

// ── Purchase Orders ─────────────────────────────
export const getPurchaseOrders = async (req, res, next) => {
  try {
    const result = await adminService.getAllPurchaseOrders(req.query);
    res.json({ success: true, data: result });
  } catch (error) { next(error); }
};

export const createPurchaseOrder = async (req, res, next) => {
  try {
    const po = await adminService.createPurchaseOrder(req.user._id, req.body);
    res.status(201).json({ success: true, data: po });
  } catch (error) { next(error); }
};

export const updatePurchaseOrderStatus = async (req, res, next) => {
  try {
    const po = await adminService.updatePurchaseOrderStatus(req.params.id, req.body.status);
    res.json({ success: true, data: po });
  } catch (error) { next(error); }
};
