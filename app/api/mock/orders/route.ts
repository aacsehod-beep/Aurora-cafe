import { NextResponse } from "next/server";

// Dummy orders data
const orders = [
  {
    id: "ORD-001",
    userId: "user-1",
    items: [
      { id: 1, name: "Espresso", quantity: 1, price: 3.5 },
      { id: 5, name: "Croissant", quantity: 2, price: 3.0 },
    ],
    total: 9.5,
    status: "completed",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    deliveryAddress: "123 Main St, Downtown",
  },
  {
    id: "ORD-002",
    userId: "user-1",
    items: [{ id: 2, name: "Cappuccino", quantity: 2, price: 4.5 }],
    total: 9.0,
    status: "pending",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    deliveryAddress: "123 Main St, Downtown",
  },
  {
    id: "ORD-003",
    userId: "user-2",
    items: [
      { id: 3, name: "Latte", quantity: 1, price: 4.75 },
      { id: 7, name: "Iced Coffee", quantity: 1, price: 4.0 },
    ],
    total: 8.75,
    status: "in-progress",
    createdAt: new Date(Date.now() - 1800000).toISOString(),
    deliveryAddress: "456 Oak Ave, Midtown",
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Get all orders for a user
export async function GET(request: Request) {
  await delay(600);

  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (userId) {
    const userOrders = orders.filter((order) => order.userId === userId);
    return NextResponse.json(
      {
        status: "success",
        message: "User orders retrieved successfully",
        data: userOrders,
        count: userOrders.length,
      },
      { status: 200 }
    );
  }

  return NextResponse.json(
    {
      status: "success",
      message: "All orders retrieved successfully",
      data: orders,
      count: orders.length,
    },
    { status: 200 }
  );
}

// Create a new order
export async function POST(request: Request) {
  await delay(1200);

  try {
    const body = await request.json();

    if (!body.userId || !body.items || !body.total) {
      return NextResponse.json(
        {
          status: "error",
          message: "Missing required fields: userId, items, total",
        },
        { status: 400 }
      );
    }

    const newOrder = {
      id: `ORD-${(orders.length + 1).toString().padStart(3, "0")}`,
      userId: body.userId,
      items: body.items,
      total: body.total,
      status: "pending",
      createdAt: new Date().toISOString(),
      deliveryAddress: body.deliveryAddress || "Address not provided",
    };

    orders.push(newOrder);

    return NextResponse.json(
      {
        status: "success",
        message: "Order created successfully",
        data: newOrder,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to create order",
      },
      { status: 400 }
    );
  }
}
