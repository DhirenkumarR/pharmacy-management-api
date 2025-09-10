import Medicine from "./Medicine";
import Stock from "./Stock";
import Supplier from "./Supplier";
import Customer from "./Customer";
import Prescription from "./Prescription";
import PrescriptionItem from "./PrescriptionItem";
import Sale from "./Sale";
import SaleItem from "./SaleItem";
import Staff from "./Staff";
import AuditLog from "./AuditLog";

/**
 * ================================
 * Associations
 * ================================
 */

// Medicine ↔ Stock
Medicine.hasMany(Stock, { foreignKey: "medicine_id", as: "stocks" });
Stock.belongsTo(Medicine, { foreignKey: "medicine_id", as: "medicine" });

// Supplier ↔ Stock
Supplier.hasMany(Stock, { foreignKey: "supplier_id", as: "stocks" });
Stock.belongsTo(Supplier, { foreignKey: "supplier_id", as: "supplier" });

// Customer ↔ Prescription
Customer.hasMany(Prescription, { foreignKey: "customer_id", as: "prescriptions" });
Prescription.belongsTo(Customer, { foreignKey: "customer_id", as: "customer" });

// Staff ↔ Prescription
Staff.hasMany(Prescription, { foreignKey: "staff_id", as: "prescriptions" });
Prescription.belongsTo(Staff, { foreignKey: "staff_id", as: "staff" });

// Prescription ↔ PrescriptionItem
Prescription.hasMany(PrescriptionItem, { foreignKey: "prescription_id", as: "items" });
PrescriptionItem.belongsTo(Prescription, { foreignKey: "prescription_id", as: "prescription" });

// Medicine ↔ PrescriptionItem
Medicine.hasMany(PrescriptionItem, { foreignKey: "medicine_id", as: "prescription_items" });
PrescriptionItem.belongsTo(Medicine, { foreignKey: "medicine_id", as: "medicine" });

// Customer ↔ Sales
Customer.hasMany(Sale, { foreignKey: "customer_id", as: "sales" });
Sale.belongsTo(Customer, { foreignKey: "customer_id", as: "customer" });

// Staff ↔ Sales
Staff.hasMany(Sale, { foreignKey: "staff_id", as: "sales" });
Sale.belongsTo(Staff, { foreignKey: "staff_id", as: "staff" });

// Sale ↔ SaleItem
Sale.hasMany(SaleItem, { foreignKey: "sale_id", as: "items" });
SaleItem.belongsTo(Sale, { foreignKey: "sale_id", as: "sale" });

// Medicine ↔ SaleItem
Medicine.hasMany(SaleItem, { foreignKey: "medicine_id", as: "sale_items" });
SaleItem.belongsTo(Medicine, { foreignKey: "medicine_id", as: "medicine" });

// Staff ↔ AuditLogs
Staff.hasMany(AuditLog, { foreignKey: "staff_id", as: "audit_logs" });
AuditLog.belongsTo(Staff, { foreignKey: "staff_id", as: "staff" });

export {
  Medicine,
  Stock,
  Supplier,
  Customer,
  Prescription,
  PrescriptionItem,
  Sale,
  SaleItem,
  Staff,
  AuditLog,
};