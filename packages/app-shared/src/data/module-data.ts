import type { ModuleDefinition } from "../types/generate-file.js";

export const MODULES: ModuleDefinition[] = [
  // ============================================================
  // Identity & Access Management
  // ============================================================
  {
    name: "users",
    directory: "users",
    singular: "user",
    displayName: "User",
  },
  {
    name: "auth",
    directory: "auth",
    singular: "auth",
    displayName: "Authentication",
  },
  {
    name: "roles",
    directory: "roles",
    singular: "role",
    displayName: "Role",
  },
  {
    name: "permissions",
    directory: "permissions",
    singular: "permission",
    displayName: "Permission",
  },
  {
    name: "customers",
    directory: "customers",
    singular: "customer",
    displayName: "Customer",
  },
  {
    name: "employees",
    directory: "employees",
    singular: "employee",
    displayName: "Employee",
  },
  {
    name: "suppliers",
    directory: "suppliers",
    singular: "supplier",
    displayName: "Supplier",
  },

  // ============================================================
  // Product & Catalog Management
  // ============================================================
  {
    name: "products",
    directory: "products",
    singular: "product",
    displayName: "Product",
  },
  {
    name: "categories",
    directory: "categories",
    singular: "category",
    displayName: "Category",
  },
  {
    name: "brands",
    directory: "brands",
    singular: "brand",
    displayName: "Brand",
  },
  {
    name: "variants",
    directory: "variants",
    singular: "variant",
    displayName: "Product Variant",
  },
  {
    name: "attributes",
    directory: "attributes",
    singular: "attribute",
    displayName: "Product Attribute",
  },
  {
    name: "tags",
    directory: "tags",
    singular: "tag",
    displayName: "Product Tag",
  },
  {
    name: "pricing",
    directory: "pricing",
    singular: "price",
    displayName: "Product Pricing",
  },
  {
    name: "reviews",
    directory: "reviews",
    singular: "review",
    displayName: "Product Review",
  },
  {
    name: "wishlists",
    directory: "wishlists",
    singular: "wishlist",
    displayName: "Wishlist",
  },

  // ============================================================
  // Inventory Management
  // ============================================================
  {
    name: "inventory",
    directory: "inventory",
    singular: "inventory",
    displayName: "Inventory",
  },
  {
    name: "warehouses",
    directory: "warehouses",
    singular: "warehouse",
    displayName: "Warehouse",
  },
  {
    name: "stock",
    directory: "stock",
    singular: "stock",
    displayName: "Stock",
  },
  {
    name: "stock-adjustments",
    directory: "stock-adjustments",
    singular: "stockAdjustment",
    displayName: "Stock Adjustment",
  },
  {
    name: "stock-transfers",
    directory: "stock-transfers",
    singular: "stockTransfer",
    displayName: "Stock Transfer",
  },
  {
    name: "stock-movements",
    directory: "stock-movements",
    singular: "stockMovement",
    displayName: "Stock Movement",
  },
  {
    name: "stock-counts",
    directory: "stock-counts",
    singular: "stockCount",
    displayName: "Stock Count",
  },
  {
    name: "low-stock-alerts",
    directory: "low-stock-alerts",
    singular: "lowStockAlert",
    displayName: "Low Stock Alert",
  },
  {
    name: "units",
    directory: "units",
    singular: "unit",
    displayName: "Unit of Measurement",
  },

  // ============================================================
  // Purchasing & Procurement
  // ============================================================
  {
    name: "purchase-orders",
    directory: "purchase-orders",
    singular: "purchaseOrder",
    displayName: "Purchase Order",
  },
  {
    name: "purchase-receipts",
    directory: "purchase-receipts",
    singular: "purchaseReceipt",
    displayName: "Purchase Receipt",
  },
  {
    name: "supplier-payments",
    directory: "supplier-payments",
    singular: "supplierPayment",
    displayName: "Supplier Payment",
  },
  {
    name: "goods-receipts",
    directory: "goods-receipts",
    singular: "goodsReceipt",
    displayName: "Goods Receipt",
  },

  // ============================================================
  // Sales & Order Management
  // ============================================================
  {
    name: "carts",
    directory: "carts",
    singular: "cart",
    displayName: "Shopping Cart",
  },
  {
    name: "orders",
    directory: "orders",
    singular: "order",
    displayName: "Order",
  },
  {
    name: "order-items",
    directory: "order-items",
    singular: "orderItem",
    displayName: "Order Item",
  },
  {
    name: "invoices",
    directory: "invoices",
    singular: "invoice",
    displayName: "Invoice",
  },
  {
    name: "shipments",
    directory: "shipments",
    singular: "shipment",
    displayName: "Shipment",
  },
  {
    name: "returns",
    directory: "returns",
    singular: "return",
    displayName: "Product Return",
  },
  {
    name: "refunds",
    directory: "refunds",
    singular: "refund",
    displayName: "Refund",
  },

  // ============================================================
  // Payments & Finance
  // ============================================================
  {
    name: "payments",
    directory: "payments",
    singular: "payment",
    displayName: "Payment",
  },
  {
    name: "transactions",
    directory: "transactions",
    singular: "transaction",
    displayName: "Transaction",
  },
  {
    name: "expenses",
    directory: "expenses",
    singular: "expense",
    displayName: "Expense",
  },
  {
    name: "accounts",
    directory: "accounts",
    singular: "account",
    displayName: "Account",
  },
  {
    name: "ledgers",
    directory: "ledgers",
    singular: "ledger",
    displayName: "Ledger",
  },
  {
    name: "taxes",
    directory: "taxes",
    singular: "tax",
    displayName: "Tax",
  },
  {
    name: "discounts",
    directory: "discounts",
    singular: "discount",
    displayName: "Discount",
  },
  {
    name: "coupons",
    directory: "coupons",
    singular: "coupon",
    displayName: "Coupon",
  },

  // ============================================================
  // Business Operations
  // ============================================================
  {
    name: "notifications",
    directory: "notifications",
    singular: "notification",
    displayName: "Notification",
  },
  {
    name: "reports",
    directory: "reports",
    singular: "report",
    displayName: "Report",
  },
  {
    name: "analytics",
    directory: "analytics",
    singular: "analytic",
    displayName: "Analytics",
  },
  {
    name: "settings",
    directory: "settings",
    singular: "setting",
    displayName: "Application Setting",
  },
  {
    name: "audit-logs",
    directory: "audit-logs",
    singular: "auditLog",
    displayName: "Audit Log",
  },
  {
    name: "files",
    directory: "files",
    singular: "file",
    displayName: "File",
  },
  {
    name: "activity-logs",
    directory: "activity-logs",
    singular: "activityLog",
    displayName: "Activity Log",
  },

  // ============================================================
  // Existing Event Management
  // ============================================================
  {
    name: "events",
    directory: "events",
    singular: "event",
    displayName: "Event",
  },
  {
    name: "bookings",
    directory: "bookings",
    singular: "booking",
    displayName: "Booking",
  },
];
