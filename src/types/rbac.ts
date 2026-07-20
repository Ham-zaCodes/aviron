// Role-based Access Control (RBAC) System
// Enterprise-level role and permission management

export enum UserRole {
  // Customer Roles
  CUSTOMER = 'customer',
  PREMIUM_CUSTOMER = 'premium_customer',
  
  // Staff Roles
  SALES_ASSOCIATE = 'sales_associate',
  CUSTOMER_SERVICE = 'customer_service',
  INVENTORY_MANAGER = 'inventory_manager',
  
  // Management Roles
  STORE_MANAGER = 'store_manager',
  REGIONAL_MANAGER = 'regional_manager',
  
  // Administrative Roles
  ADMIN = 'admin',
  SUPER_ADMIN = 'super_admin',
  
  // System Roles
  SYSTEM = 'system'
}

export enum Permission {
  // Product Permissions
  PRODUCT_VIEW = 'product:view',
  PRODUCT_CREATE = 'product:create',
  PRODUCT_UPDATE = 'product:update',
  PRODUCT_DELETE = 'product:delete',
  PRODUCT_MANAGE_INVENTORY = 'product:manage_inventory',
  
  // Order Permissions
  ORDER_VIEW_OWN = 'order:view_own',
  ORDER_VIEW_ALL = 'order:view_all',
  ORDER_CREATE = 'order:create',
  ORDER_UPDATE = 'order:update',
  ORDER_CANCEL = 'order:cancel',
  ORDER_FULFILL = 'order:fulfill',
  ORDER_REFUND = 'order:refund',
  
  // User Management Permissions
  USER_VIEW_OWN = 'user:view_own',
  USER_VIEW_ALL = 'user:view_all',
  USER_CREATE = 'user:create',
  USER_UPDATE_OWN = 'user:update_own',
  USER_UPDATE_ALL = 'user:update_all',
  USER_DELETE = 'user:delete',
  USER_MANAGE_ROLES = 'user:manage_roles',
  
  // Analytics & Reporting
  ANALYTICS_VIEW_BASIC = 'analytics:view_basic',
  ANALYTICS_VIEW_ADVANCED = 'analytics:view_advanced',
  ANALYTICS_EXPORT = 'analytics:export',
  
  // Financial Permissions
  FINANCIAL_VIEW_REVENUE = 'financial:view_revenue',
  FINANCIAL_MANAGE_PRICING = 'financial:manage_pricing',
  FINANCIAL_PROCESS_REFUNDS = 'financial:process_refunds',
  
  // System Administration
  SYSTEM_SETTINGS = 'system:settings',
  SYSTEM_BACKUP = 'system:backup',
  SYSTEM_LOGS = 'system:logs',
  SYSTEM_MAINTENANCE = 'system:maintenance',
  
  // Content Management
  CONTENT_MANAGE = 'content:manage',
  CONTENT_PUBLISH = 'content:publish',
  
  // Customer Service
  CUSTOMER_SUPPORT = 'customer:support',
  CUSTOMER_COMMUNICATION = 'customer:communication'
}

// Base permissions for each role
const CUSTOMER_PERMISSIONS = [
  Permission.PRODUCT_VIEW,
  Permission.ORDER_VIEW_OWN,
  Permission.ORDER_CREATE,
  Permission.ORDER_CANCEL,
  Permission.USER_VIEW_OWN,
  Permission.USER_UPDATE_OWN
];

const STORE_MANAGER_PERMISSIONS = [
  Permission.PRODUCT_VIEW,
  Permission.PRODUCT_CREATE,
  Permission.PRODUCT_UPDATE,
  Permission.PRODUCT_DELETE,
  Permission.PRODUCT_MANAGE_INVENTORY,
  Permission.ORDER_VIEW_ALL,
  Permission.ORDER_UPDATE,
  Permission.ORDER_FULFILL,
  Permission.ORDER_REFUND,
  Permission.USER_VIEW_ALL,
  Permission.USER_CREATE,
  Permission.USER_UPDATE_ALL,
  Permission.ANALYTICS_VIEW_ADVANCED,
  Permission.FINANCIAL_VIEW_REVENUE,
  Permission.FINANCIAL_MANAGE_PRICING,
  Permission.CUSTOMER_SUPPORT,
  Permission.CUSTOMER_COMMUNICATION,
  Permission.CONTENT_MANAGE
];

// Role-Permission Mapping
export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  [UserRole.CUSTOMER]: CUSTOMER_PERMISSIONS,
  
  [UserRole.PREMIUM_CUSTOMER]: [
    ...CUSTOMER_PERMISSIONS,
    Permission.ANALYTICS_VIEW_BASIC
  ],
  
  [UserRole.SALES_ASSOCIATE]: [
    Permission.PRODUCT_VIEW,
    Permission.ORDER_VIEW_ALL,
    Permission.ORDER_CREATE,
    Permission.ORDER_UPDATE,
    Permission.CUSTOMER_SUPPORT,
    Permission.CUSTOMER_COMMUNICATION,
    Permission.USER_VIEW_ALL
  ],
  
  [UserRole.CUSTOMER_SERVICE]: [
    Permission.PRODUCT_VIEW,
    Permission.ORDER_VIEW_ALL,
    Permission.ORDER_UPDATE,
    Permission.ORDER_CANCEL,
    Permission.ORDER_REFUND,
    Permission.CUSTOMER_SUPPORT,
    Permission.CUSTOMER_COMMUNICATION,
    Permission.USER_VIEW_ALL,
    Permission.USER_UPDATE_ALL
  ],
  
  [UserRole.INVENTORY_MANAGER]: [
    Permission.PRODUCT_VIEW,
    Permission.PRODUCT_CREATE,
    Permission.PRODUCT_UPDATE,
    Permission.PRODUCT_MANAGE_INVENTORY,
    Permission.ORDER_VIEW_ALL,
    Permission.ORDER_FULFILL,
    Permission.ANALYTICS_VIEW_BASIC
  ],
  
  [UserRole.STORE_MANAGER]: STORE_MANAGER_PERMISSIONS,
  
  [UserRole.REGIONAL_MANAGER]: [
    ...STORE_MANAGER_PERMISSIONS,
    Permission.ANALYTICS_EXPORT,
    Permission.FINANCIAL_PROCESS_REFUNDS,
    Permission.USER_MANAGE_ROLES,
    Permission.CONTENT_PUBLISH
  ],
  
  [UserRole.ADMIN]: [
    ...STORE_MANAGER_PERMISSIONS,
    Permission.ANALYTICS_EXPORT,
    Permission.FINANCIAL_PROCESS_REFUNDS,
    Permission.USER_MANAGE_ROLES,
    Permission.CONTENT_PUBLISH,
    Permission.USER_DELETE,
    Permission.SYSTEM_SETTINGS,
    Permission.SYSTEM_LOGS
  ],
  
  [UserRole.SUPER_ADMIN]: [
    ...Object.values(Permission)
  ],
  
  [UserRole.SYSTEM]: [
    ...Object.values(Permission)
  ]
};

// Role Hierarchy (higher roles inherit permissions from lower roles)
export const ROLE_HIERARCHY: Record<UserRole, number> = {
  [UserRole.CUSTOMER]: 1,
  [UserRole.PREMIUM_CUSTOMER]: 2,
  [UserRole.SALES_ASSOCIATE]: 10,
  [UserRole.CUSTOMER_SERVICE]: 15,
  [UserRole.INVENTORY_MANAGER]: 20,
  [UserRole.STORE_MANAGER]: 30,
  [UserRole.REGIONAL_MANAGER]: 40,
  [UserRole.ADMIN]: 50,
  [UserRole.SUPER_ADMIN]: 90,
  [UserRole.SYSTEM]: 100
};

// Role Display Names
export const ROLE_DISPLAY_NAMES: Record<UserRole, string> = {
  [UserRole.CUSTOMER]: 'Customer',
  [UserRole.PREMIUM_CUSTOMER]: 'Premium Customer',
  [UserRole.SALES_ASSOCIATE]: 'Sales Associate',
  [UserRole.CUSTOMER_SERVICE]: 'Customer Service Representative',
  [UserRole.INVENTORY_MANAGER]: 'Inventory Manager',
  [UserRole.STORE_MANAGER]: 'Store Manager',
  [UserRole.REGIONAL_MANAGER]: 'Regional Manager',
  [UserRole.ADMIN]: 'Administrator',
  [UserRole.SUPER_ADMIN]: 'Super Administrator',
  [UserRole.SYSTEM]: 'System'
};

// Role Descriptions
export const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  [UserRole.CUSTOMER]: 'Standard customer with basic shopping privileges',
  [UserRole.PREMIUM_CUSTOMER]: 'Premium customer with enhanced features and analytics access',
  [UserRole.SALES_ASSOCIATE]: 'Front-line sales staff with customer interaction capabilities',
  [UserRole.CUSTOMER_SERVICE]: 'Customer service representative with order management and support capabilities',
  [UserRole.INVENTORY_MANAGER]: 'Manages product inventory, stock levels, and fulfillment operations',
  [UserRole.STORE_MANAGER]: 'Manages store operations, staff, and has full product and order management access',
  [UserRole.REGIONAL_MANAGER]: 'Oversees multiple stores with advanced analytics and user management capabilities',
  [UserRole.ADMIN]: 'System administrator with comprehensive access to system settings and user management',
  [UserRole.SUPER_ADMIN]: 'Highest level administrator with complete system access and control',
  [UserRole.SYSTEM]: 'System-level access for automated processes and integrations'
};

// Department/Team Classifications
export enum Department {
  CUSTOMER_FACING = 'customer_facing',
  OPERATIONS = 'operations',
  MANAGEMENT = 'management',
  ADMINISTRATION = 'administration',
  SYSTEM = 'system'
}

export const ROLE_DEPARTMENTS: Record<UserRole, Department> = {
  [UserRole.CUSTOMER]: Department.CUSTOMER_FACING,
  [UserRole.PREMIUM_CUSTOMER]: Department.CUSTOMER_FACING,
  [UserRole.SALES_ASSOCIATE]: Department.CUSTOMER_FACING,
  [UserRole.CUSTOMER_SERVICE]: Department.CUSTOMER_FACING,
  [UserRole.INVENTORY_MANAGER]: Department.OPERATIONS,
  [UserRole.STORE_MANAGER]: Department.MANAGEMENT,
  [UserRole.REGIONAL_MANAGER]: Department.MANAGEMENT,
  [UserRole.ADMIN]: Department.ADMINISTRATION,
  [UserRole.SUPER_ADMIN]: Department.ADMINISTRATION,
  [UserRole.SYSTEM]: Department.SYSTEM
};