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

// Get a specific order by ID
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  await delay(500);

  const order = orders.find((o) => o.id === params.id);

  if (!order) {
    return NextResponse.json(
      {
        status: "error",
        message: `Order with ID ${params.id} not found`,
      },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      status: "success",
      message: "Order retrieved successfully",
      data: order,
    },
    { status: 200 }
  );
}

// Update order status
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  await delay(700);

  try {
    const body = await request.json();
    const order = orders.find((o) => o.id === params.id);

    if (!order) {
      return NextResponse.json(
        {
          status: "error",
          message: `Order with ID ${params.id} not found`,
        },
        { status: 404 }
      );
    }

    // Update allowed fields
    if (body.status) order.status = body.status;
    if (body.deliveryAddress) order.deliveryAddress = body.deliveryAddress;

    return NextResponse.json(
      {
        status: "success",
        message: "Order updated successfully",
        data: order,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to update order",
      },
      { status: 400 }
    );
  }
}

// Delete order
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  await delay(600);

  const orderIndex = orders.findIndex((o) => o.id === params.id);

  if (orderIndex === -1) {
    return NextResponse.json(
      {
        status: "error",
        message: `Order with ID ${params.id} not found`,
      },
      { status: 404 }
    );
  }

  const deletedOrder = orders.splice(orderIndex, 1);

  return NextResponse.json(
    {
      status: "success",
      message: "Order deleted successfully",
      data: deletedOrder[0],
    },
    { status: 200 }
  );
}
