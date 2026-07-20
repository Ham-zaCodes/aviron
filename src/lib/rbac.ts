import { UserRole, Permission, ROLE_PERMISSIONS, ROLE_HIERARCHY, Department, ROLE_DEPARTMENTS } from '@/types/rbac';

/**
 * Permission Management Utilities
 * Enterprise-level RBAC helper functions
 */

export class PermissionManager {
  /**
   * Check if a user role has a specific permission
   */
  static hasPermission(userRole: UserRole, permission: Permission): boolean {
    const rolePermissions = ROLE_PERMISSIONS[userRole] || [];
    return rolePermissions.includes(permission);
  }

  /**
   * Check if a user role has any of the specified permissions
   */
  static hasAnyPermission(userRole: UserRole, permissions: Permission[]): boolean {
    return permissions.some(permission => this.hasPermission(userRole, permission));
  }

  /**
   * Check if a user role has all of the specified permissions
   */
  static hasAllPermissions(userRole: UserRole, permissions: Permission[]): boolean {
    return permissions.every(permission => this.hasPermission(userRole, permission));
  }

  /**
   * Get all permissions for a specific role
   */
  static getRolePermissions(userRole: UserRole): Permission[] {
    return ROLE_PERMISSIONS[userRole] || [];
  }

  /**
   * Check if one role is higher than another in hierarchy
   */
  static isRoleHigherThan(role1: UserRole, role2: UserRole): boolean {
    return ROLE_HIERARCHY[role1] > ROLE_HIERARCHY[role2];
  }

  /**
   * Check if one role is equal or higher than another
   */
  static isRoleEqualOrHigherThan(role1: UserRole, role2: UserRole): boolean {
    return ROLE_HIERARCHY[role1] >= ROLE_HIERARCHY[role2];
  }

  /**
   * Get the minimum role required for a permission
   */
  static getMinimumRoleForPermission(permission: Permission): UserRole | null {
    const rolesWithPermission = Object.entries(ROLE_PERMISSIONS)
      .filter(([_, permissions]) => permissions.includes(permission))
      .map(([role, _]) => role as UserRole)
      .sort((a, b) => ROLE_HIERARCHY[a] - ROLE_HIERARCHY[b]);

    return rolesWithPermission.length > 0 ? rolesWithPermission[0] : null;
  }

  /**
   * Check if user can access a specific department
   */
  static canAccessDepartment(userRole: UserRole, department: Department): boolean {
    const userDepartment = ROLE_DEPARTMENTS[userRole];
    
    // System and Admin roles can access all departments
    if (userDepartment === Department.SYSTEM || userDepartment === Department.ADMINISTRATION) {
      return true;
    }
    
    // Management can access customer-facing and operations
    if (userDepartment === Department.MANAGEMENT) {
      return [Department.CUSTOMER_FACING, Department.OPERATIONS, Department.MANAGEMENT].includes(department);
    }
    
    // Operations can access customer-facing
    if (userDepartment === Department.OPERATIONS) {
      return [Department.CUSTOMER_FACING, Department.OPERATIONS].includes(department);
    }
    
    // Same department access
    return userDepartment === department;
  }

  /**
   * Filter roles that user can manage (assign/modify)
   */
  static getManageableRoles(userRole: UserRole): UserRole[] {
    const userLevel = ROLE_HIERARCHY[userRole];
    
    return Object.entries(ROLE_HIERARCHY)
      .filter(([_, level]) => level < userLevel)
      .map(([role, _]) => role as UserRole);
  }

  /**
   * Check if user can manage another user based on roles
   */
  static canManageUser(managerRole: UserRole, targetUserRole: UserRole): boolean {
    // Must have user management permission
    if (!this.hasPermission(managerRole, Permission.USER_MANAGE_ROLES)) {
      return false;
    }
    
    // Can only manage users with lower hierarchy level
    return this.isRoleHigherThan(managerRole, targetUserRole);
  }

  /**
   * Get user's access level description
   */
  static getAccessLevelDescription(userRole: UserRole): string {
    const level = ROLE_HIERARCHY[userRole];
    
    if (level >= 90) return 'Full System Access';
    if (level >= 50) return 'Administrative Access';
    if (level >= 30) return 'Management Access';
    if (level >= 10) return 'Staff Access';
    return 'Customer Access';
  }

  /**
   * Validate role transition (promotion/demotion)
   */
  static canTransitionRole(currentRole: UserRole, newRole: UserRole, actorRole: UserRole): {
    allowed: boolean;
    reason?: string;
  } {
    // Actor must have role management permission
    if (!this.hasPermission(actorRole, Permission.USER_MANAGE_ROLES)) {
      return { allowed: false, reason: 'Insufficient permissions to manage roles' };
    }

    // Actor must be higher than both current and new roles
    if (!this.isRoleHigherThan(actorRole, currentRole)) {
      return { allowed: false, reason: 'Cannot modify user with equal or higher role' };
    }

    if (!this.isRoleHigherThan(actorRole, newRole)) {
      return { allowed: false, reason: 'Cannot assign role equal or higher than your own' };
    }

    // System role can only be assigned by Super Admin
    if (newRole === UserRole.SYSTEM && actorRole !== UserRole.SUPER_ADMIN) {
      return { allowed: false, reason: 'Only Super Admin can assign System role' };
    }

    return { allowed: true };
  }
}

/**
 * Route Protection Utilities
 */
export class RouteProtection {
  /**
   * Check if user can access admin routes
   */
  static canAccessAdmin(userRole: UserRole): boolean {
    return PermissionManager.hasAnyPermission(userRole, [
      Permission.PRODUCT_CREATE,
      Permission.ORDER_VIEW_ALL,
      Permission.USER_VIEW_ALL,
      Permission.ANALYTICS_VIEW_BASIC
    ]);
  }

  /**
   * Check if user can access management dashboard
   */
  static canAccessManagement(userRole: UserRole): boolean {
    return PermissionManager.isRoleEqualOrHigherThan(userRole, UserRole.STORE_MANAGER);
  }

  /**
   * Check if user can access system settings
   */
  static canAccessSystemSettings(userRole: UserRole): boolean {
    return PermissionManager.hasPermission(userRole, Permission.SYSTEM_SETTINGS);
  }

  /**
   * Get allowed navigation items for user role
   */
  static getAllowedNavItems(userRole: UserRole): string[] {
    const items: string[] = [];

    if (PermissionManager.hasPermission(userRole, Permission.PRODUCT_VIEW)) {
      items.push('products');
    }

    if (PermissionManager.hasPermission(userRole, Permission.ORDER_VIEW_ALL)) {
      items.push('orders');
    }

    if (PermissionManager.hasPermission(userRole, Permission.USER_VIEW_ALL)) {
      items.push('users');
    }

    if (PermissionManager.hasPermission(userRole, Permission.ANALYTICS_VIEW_BASIC)) {
      items.push('analytics');
    }

    if (PermissionManager.hasPermission(userRole, Permission.SYSTEM_SETTINGS)) {
      items.push('settings');
    }

    return items;
  }
}

/**
 * Data Access Control
 */
export class DataAccessControl {
  /**
   * Check if user can view specific order
   */
  static canViewOrder(userRole: UserRole, orderUserId: string, currentUserId: string): boolean {
    // Can view all orders
    if (PermissionManager.hasPermission(userRole, Permission.ORDER_VIEW_ALL)) {
      return true;
    }

    // Can view own orders
    if (PermissionManager.hasPermission(userRole, Permission.ORDER_VIEW_OWN)) {
      return orderUserId === currentUserId;
    }

    return false;
  }

  /**
   * Check if user can modify specific order
   */
  static canModifyOrder(userRole: UserRole, orderUserId: string, currentUserId: string): boolean {
    // Staff and above can modify any order
    if (PermissionManager.hasPermission(userRole, Permission.ORDER_UPDATE)) {
      return true;
    }

    // Customers can only cancel their own orders
    if (PermissionManager.hasPermission(userRole, Permission.ORDER_CANCEL)) {
      return orderUserId === currentUserId;
    }

    return false;
  }

  /**
   * Get data filtering rules for user role
   */
  static getDataFilters(userRole: UserRole, userId: string): {
    orders?: any;
    users?: any;
    products?: any;
  } {
    const filters: any = {};

    // Order filters
    if (PermissionManager.hasPermission(userRole, Permission.ORDER_VIEW_ALL)) {
      // No filter - can see all orders
    } else if (PermissionManager.hasPermission(userRole, Permission.ORDER_VIEW_OWN)) {
      filters.orders = { user: userId };
    }

    // User filters
    if (!PermissionManager.hasPermission(userRole, Permission.USER_VIEW_ALL)) {
      filters.users = { _id: userId };
    }

    return filters;
  }
}

export { UserRole, Permission, ROLE_PERMISSIONS, ROLE_HIERARCHY };