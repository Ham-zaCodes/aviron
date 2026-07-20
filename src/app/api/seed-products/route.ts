import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";

export async function POST() {
  try {
    await connectDB();

    // Clear existing products
    await Product.deleteMany({});

    // Sample products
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

    // Insert sample products
    await Product.insertMany(sampleProducts);

    return NextResponse.json({
      message: "Sample products created successfully",
      count: sampleProducts.length,
    });
  } catch (error) {
    console.error("Error creating sample products:", error);
    return NextResponse.json(
      {
        message: "Error creating sample products",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}
