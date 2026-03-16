import { Router } from 'express';
import * as adminCtrl from '../controllers/admin.controller.js';
import { protect, adminOnly } from '../middlewares/auth.middleware.js';
import validate from '../middlewares/validate.middleware.js';
import { updateInventorySchema, createSupplierSchema, createPurchaseOrderSchema } from '../validators/schemas.js';

const router = Router();

// All admin routes require auth + admin role
router.use(protect, adminOnly);

// Inventory
router.get('/inventory', adminCtrl.getInventory);
router.get('/inventory/stats', adminCtrl.getInventoryStats);
router.get('/inventory/alerts', adminCtrl.getLowStockAlerts);
router.put('/inventory/:id', validate(updateInventorySchema), adminCtrl.updateInventory);

// Suppliers
router.get('/suppliers', adminCtrl.getSuppliers);
router.post('/suppliers', validate(createSupplierSchema), adminCtrl.createSupplier);
router.put('/suppliers/:id', adminCtrl.updateSupplier);
router.delete('/suppliers/:id', adminCtrl.deleteSupplier);

// Purchase Orders
router.get('/purchase-orders', adminCtrl.getPurchaseOrders);
router.post('/purchase-orders', validate(createPurchaseOrderSchema), adminCtrl.createPurchaseOrder);
router.put('/purchase-orders/:id/status', adminCtrl.updatePurchaseOrderStatus);

export default router;
