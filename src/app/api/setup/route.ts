import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import Product from "@/models/Product";
import { UserRole } from "@/types/rbac";

export async function POST() {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    // Create professional user hierarchy
    const professionalUsers = [
      // Customers
      {
        name: "John Customer",
        email: "customer@aviron.com",
        password: "customer123",
        role: UserRole.CUSTOMER,
        isActive: true,
      },
      {
        name: "Sarah Premium",
        email: "premium@aviron.com",
        password: "premium123",
        role: UserRole.PREMIUM_CUSTOMER,
        isActive: true,
      },

      // Staff Members
      {
        name: "Mike Sales",
        email: "sales@aviron.com",
        password: "sales123",
        role: UserRole.SALES_ASSOCIATE,
        employeeId: "EMP001",
        department: "Sales",
        isActive: true,
      },
      {
        name: "Lisa Support",
        email: "support@aviron.com",
        password: "support123",
        role: UserRole.CUSTOMER_SERVICE,
        employeeId: "EMP002",
        department: "Customer Service",
        isActive: true,
      },
      {
        name: "David Inventory",
        email: "inventory@aviron.com",
        password: "inventory123",
        role: UserRole.INVENTORY_MANAGER,
        employeeId: "EMP003",
        department: "Operations",
        isActive: true,
      },

      // Management
      {
        name: "Jennifer Manager",
        email: "manager@aviron.com",
        password: "manager123",
        role: UserRole.STORE_MANAGER,
        employeeId: "MGR001",
        department: "Management",
        isActive: true,
      },
      {
        name: "Robert Regional",
        email: "regional@aviron.com",
        password: "regional123",
        role: UserRole.REGIONAL_MANAGER,
        employeeId: "RGM001",
        department: "Regional Management",
        isActive: true,
      },

      // Administration
      {
        name: "Admin User",
        email: "admin@aviron.com",
        password: "admin123",
        role: UserRole.ADMIN,
        employeeId: "ADM001",
        department: "IT Administration",
        isActive: true,
      },
      {
        name: "Super Administrator",
        email: "superadmin@aviron.com",
        password: "superadmin123",
        role: UserRole.SUPER_ADMIN,
        employeeId: "SA001",
        department: "System Administration",
        isActive: true,
      },

      // Legacy test accounts for backward compatibility
      {
        name: "Test Customer",
        email: "test@test.com",
        password: "123456",
        role: UserRole.CUSTOMER,
        isActive: true,
      },
      {
        name: "Test Admin",
        email: "admin@test.com",
        password: "admin123",
        role: UserRole.ADMIN,
        employeeId: "TEST001",
        isActive: true,
      },
    ];

    await User.insertMany(professionalUsers);

    // Create sample products (same as before)
    const sampleProducts = [
      {
        name: "Wireless Bluetooth Headphones",
        description:
          "Premium noise-cancelling wireless headphones with 30-hour battery life and crystal-clear audio quality.",
        price: 199.99,
        category: "Electronics",
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
        stock: 25,
      },
      {
        name: "Ergonomic Office Chair",
        description:
          "Comfortable ergonomic office chair with lumbar support, adjustable height, and breathable mesh back.",
        price: 299.99,
        category: "Home & Living",
        image:
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop",
        stock: 15,
      },
      {
        name: "Minimalist Watch",
        description:
          "Elegant minimalist watch with leather strap, perfect for both casual and formal occasions.",
        price: 149.99,
        category: "Accessories",
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
        stock: 30,
      },
      {
        name: "Cotton T-Shirt",
        description:
          "Premium 100% organic cotton t-shirt, soft and comfortable for everyday wear.",
        price: 29.99,
        category: "Fashion",
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
        stock: 50,
      },
      {
        name: "Smartphone Stand",
        description:
          "Adjustable aluminum smartphone stand, compatible with all phone sizes and tablets.",
        price: 24.99,
        category: "Electronics",
        image:
          "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=500&h=500&fit=crop",
        stock: 40,
      },
      {
        name: "Leather Wallet",
        description:
          "Genuine leather wallet with RFID blocking technology and multiple card slots.",
        price: 79.99,
        category: "Accessories",
        image:
          "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=500&fit=crop",
        stock: 20,
      },
      {
        name: "Coffee Mug Set",
        description:
          "Set of 4 ceramic coffee mugs with modern design, perfect for your morning coffee.",
        price: 39.99,
        category: "Home & Living",
        image:
          "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=500&h=500&fit=crop",
        stock: 35,
      },
      {
        name: "Denim Jacket",
        description:
          "Classic denim jacket with vintage wash, perfect for layering in any season.",
        price: 89.99,
        category: "Fashion",
        image:
          "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop",
        stock: 18,
      },
    ];

    await Product.insertMany(sampleProducts);

    return NextResponse.json({
      message: "Professional RBAC system setup completed successfully!",
      data: {
        users: professionalUsers.map((u) => ({
          email: u.email,
          password: u.password,
          role: u.role,
          employeeId: u.employeeId || "N/A",
          department: u.department || "Customer",
        })),
        productsCount: sampleProducts.length,
        rbacInfo: {
          totalRoles: Object.keys(UserRole).length,
          hierarchyLevels:
            "Customer → Staff → Management → Admin → Super Admin",
          features: [
            "Role-based permissions",
            "Department access control",
            "Employee hierarchy",
            "Resource ownership validation",
            "Audit trail support",
          ],
        },
      },
    });
  } catch (error) {
    console.error("Setup error:", error);
    return NextResponse.json(
      {
        message: "Setup failed",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}
