import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { UserRole, Permission } from '@/types/rbac';
import { PermissionManager, RouteProtection } from '@/lib/rbac';

/**
 * Route Protection Middleware
 * Handles authentication and authorization for API routes and pages
 */

export interface AuthenticatedRequest extends NextRequest {
  user?: {
    id: string;
    email: string;
    role: UserRole;
    permissions?: Permission[];
  };
}

/**
 * Middleware to check if user is authenticated
 */
export async function requireAuth(request: NextRequest): Promise<{
  success: boolean;
  user?: any;
  response?: NextResponse;
}> {
  try {
    const token = await getToken({ 
      req: request, 
      secret: process.env.NEXTAUTH_SECRET 
    });

    if (!token || !token.email) {
      return {
        success: false,
        response: NextResponse.json(
          { error: 'Authentication required' },
          { status: 401 }
        )
      };
    }

    return {
      success: true,
      user: {
        id: token.id,
        email: token.email,
        role: token.role as UserRole,
        name: token.name
      }
    };
  } catch (error) {
    console.error('Auth middleware error:', error);
    return {
      success: false,
      response: NextResponse.json(
        { error: 'Authentication failed' },
        { status: 401 }
      )
    };
  }
}

/**
 * Middleware to check if user has required permission
 */
export async function requirePermission(
  request: NextRequest, 
  permission: Permission
): Promise<{
  success: boolean;
  user?: any;
  response?: NextResponse;
}> {
  const authResult = await requireAuth(request);
  
  if (!authResult.success) {
    return authResult;
  }

  const userRole = authResult.user?.role as UserRole;
  
  if (!PermissionManager.hasPermission(userRole, permission)) {
    return {
      success: false,
      response: NextResponse.json(
        { 
          error: 'Insufficient permissions',
          required: permission,
          userRole: userRole
        },
        { status: 403 }
      )
    };
  }

  return authResult;
}

/**
 * Middleware to check if user has any of the required permissions
 */
export async function requireAnyPermission(
  request: NextRequest, 
  permissions: Permission[]
): Promise<{
  success: boolean;
  user?: any;
  response?: NextResponse;
}> {
  const authResult = await requireAuth(request);
  
  if (!authResult.success) {
    return authResult;
  }

  const userRole = authResult.user?.role as UserRole;
  
  if (!PermissionManager.hasAnyPermission(userRole, permissions)) {
    return {
      success: false,
      response: NextResponse.json(
        { 
          error: 'Insufficient permissions',
          required: permissions,
          userRole: userRole
        },
        { status: 403 }
      )
    };
  }

  return authResult;
}

/**
 * Middleware to check if user has minimum role level
 */
export async function requireMinimumRole(
  request: NextRequest, 
  minimumRole: UserRole
): Promise<{
  success: boolean;
  user?: any;
  response?: NextResponse;
}> {
  const authResult = await requireAuth(request);
  
  if (!authResult.success) {
    return authResult;
  }

  const userRole = authResult.user?.role as UserRole;
  
  if (!PermissionManager.isRoleEqualOrHigherThan(userRole, minimumRole)) {
    return {
      success: false,
      response: NextResponse.json(
        { 
          error: 'Insufficient role level',
          required: minimumRole,
          userRole: userRole
        },
        { status: 403 }
      )
    };
  }

  return authResult;
}

/**
 * Middleware for admin routes
 */
export async function requireAdmin(request: NextRequest) {
  return await requireMinimumRole(request, UserRole.ADMIN);
}

/**
 * Middleware for management routes
 */
export async function requireManagement(request: NextRequest) {
  return await requireMinimumRole(request, UserRole.STORE_MANAGER);
}

/**
 * Middleware for staff routes
 */
export async function requireStaff(request: NextRequest) {
  return await requireMinimumRole(request, UserRole.SALES_ASSOCIATE);
}

/**
 * Resource ownership check
 */
export async function requireOwnershipOrPermission(
  request: NextRequest,
  resourceUserId: string,
  fallbackPermission: Permission
): Promise<{
  success: boolean;
  user?: any;
  response?: NextResponse;
}> {
  const authResult = await requireAuth(request);
  
  if (!authResult.success) {
    return authResult;
  }

  const user = authResult.user;
  const userRole = user?.role as UserRole;

  // Check if user owns the resource
  if (user?.id === resourceUserId) {
    return authResult;
  }

  // Check if user has permission to access others' resources
  if (PermissionManager.hasPermission(userRole, fallbackPermission)) {
    return authResult;
  }

  return {
    success: false,
    response: NextResponse.json(
      { 
        error: 'Access denied - insufficient permissions or ownership',
        required: fallbackPermission
      },
      { status: 403 }
    )
  };
}

/**
 * Utility function to create protected API handler
 */
export function withAuth(
  handler: (request: NextRequest, user: any) => Promise<NextResponse>,
  options?: {
    permission?: Permission;
    permissions?: Permission[];
    minimumRole?: UserRole;
  }
) {
  return async (request: NextRequest) => {
    let authResult;

    if (options?.permission) {
      authResult = await requirePermission(request, options.permission);
    } else if (options?.permissions) {
      authResult = await requireAnyPermission(request, options.permissions);
    } else if (options?.minimumRole) {
      authResult = await requireMinimumRole(request, options.minimumRole);
    } else {
      authResult = await requireAuth(request);
    }

    if (!authResult.success) {
      return authResult.response!;
    }

    return handler(request, authResult.user);
  };
}

/**
 * Client-side permission checking hook
 */
export function usePermissions() {
  // This would be implemented as a React hook for client-side permission checking
  // For now, returning a placeholder structure
  return {
    hasPermission: (permission: Permission) => false,
    hasAnyPermission: (permissions: Permission[]) => false,
    hasRole: (role: UserRole) => false,
    canAccess: (resource: string) => false
  };
}