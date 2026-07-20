import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Order from "@/models/Order";
import Product from "@/models/Product";

export async function GET(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    const query = userId ? { user: userId } : {};
    const orders = await Order.find(query)
      .populate("user", "name email")
      .populate("items.product", "name image")
      .sort({ createdAt: -1 });

    return NextResponse.json(orders, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { items, shippingAddress, totalAmount, userId } = body;

    // 1. Basic Validation
    if (!items || items.length === 0) {
      return NextResponse.json({ error: "No items in order" }, { status: 400 });
    }

    // 2. Create the Order in MongoDB
    const newOrder = await Order.create({
      user: userId, // From NextAuth session
      items: items.map((item: any) => ({
        product: item._id,
        quantity: item.quantity,
        price: item.price,
      })),
      totalAmount,
      shippingAddress,
      status: "Pending",
      paymentStatus: "Paid", // Assuming successful checkout
    });

    // 3. Update Inventory (Decrement Stock)
    for (const item of items) {
      await Product.findByIdAndUpdate(item._id, {
        $inc: { stock: -item.quantity },
      });
    }

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error: any) {
    console.error("ORDER_POST_ERROR:", error);
    return NextResponse.json(
      { error: "Failed to process order" },
      { status: 500 },
    );
  }
}
