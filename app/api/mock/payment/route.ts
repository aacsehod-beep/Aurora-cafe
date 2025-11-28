import { NextResponse } from "next/server";

// Dummy payment data
const payments = [
  {
    id: "PAY-001",
    orderId: "ORD-001",
    amount: 9.5,
    currency: "USD",
    status: "completed",
    method: "credit_card",
    lastFour: "4242",
    transactionId: "txn_1A1B1C1D1E1F",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    completedAt: new Date(Date.now() - 86360000).toISOString(),
  },
  {
    id: "PAY-002",
    orderId: "ORD-002",
    amount: 9.0,
    currency: "USD",
    status: "pending",
    method: "debit_card",
    lastFour: "5555",
    transactionId: "txn_2B2C2D2E2F2G",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    completedAt: null,
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Process payment
export async function POST(request: Request) {
  await delay(2000); // Longer delay to simulate payment gateway

  try {
    const body = await request.json();

    if (!body.orderId || !body.amount || !body.method) {
      return NextResponse.json(
        {
          status: "error",
          message: "Missing required fields: orderId, amount, method",
        },
        { status: 400 }
      );
    }

    // Validate payment method
    const validMethods = ["credit_card", "debit_card", "digital_wallet", "upi"];
    if (!validMethods.includes(body.method)) {
      return NextResponse.json(
        {
          status: "error",
          message: "Invalid payment method",
        },
        { status: 400 }
      );
    }

    // Simulate payment processing (90% success rate)
    const isSuccessful = Math.random() < 0.9;

    if (!isSuccessful) {
      return NextResponse.json(
        {
          status: "error",
          message: "Payment processing failed. Please try again.",
          code: "PAYMENT_FAILED",
        },
        { status: 402 }
      );
    }

    // Create payment record
    const newPayment = {
      id: `PAY-${(payments.length + 1).toString().padStart(3, "0")}`,
      orderId: body.orderId,
      amount: body.amount,
      currency: body.currency || "USD",
      status: "completed",
      method: body.method,
      lastFour: body.cardLastFour || "****",
      transactionId: `txn_${Date.now()}_${Math.random().toString(36).substring(7).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      completedAt: new Date().toISOString(),
    };

    payments.push(newPayment);

    return NextResponse.json(
      {
        status: "success",
        message: "Payment processed successfully",
        data: newPayment,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Payment processing failed",
      },
      { status: 400 }
    );
  }
}

// Get payment status
export async function GET(request: Request) {
  await delay(500);

  const { searchParams } = new URL(request.url);
  const transactionId = searchParams.get("transactionId");
  const orderId = searchParams.get("orderId");

  if (transactionId) {
    const payment = payments.find((p) => p.transactionId === transactionId);

    if (!payment) {
      return NextResponse.json(
        {
          status: "error",
          message: "Payment not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        status: "success",
        message: "Payment retrieved successfully",
        data: payment,
      },
      { status: 200 }
    );
  }

  if (orderId) {
    const payment = payments.find((p) => p.orderId === orderId);

    if (!payment) {
      return NextResponse.json(
        {
          status: "error",
          message: "Payment for order not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        status: "success",
        message: "Payment retrieved successfully",
        data: payment,
      },
      { status: 200 }
    );
  }

  // Return all payments
  return NextResponse.json(
    {
      status: "success",
      message: "All payments retrieved successfully",
      data: payments,
      count: payments.length,
    },
    { status: 200 }
  );
}

// Refund payment
export async function PUT(request: Request) {
  await delay(1500);

  try {
    const body = await request.json();

    if (!body.transactionId) {
      return NextResponse.json(
        {
          status: "error",
          message: "Missing required field: transactionId",
        },
        { status: 400 }
      );
    }

    const payment = payments.find((p) => p.transactionId === body.transactionId);

    if (!payment) {
      return NextResponse.json(
        {
          status: "error",
          message: "Payment not found",
        },
        { status: 404 }
      );
    }

    if (payment.status === "refunded") {
      return NextResponse.json(
        {
          status: "error",
          message: "Payment already refunded",
        },
        { status: 409 }
      );
    }

    // Process refund
    payment.status = "refunded";

    return NextResponse.json(
      {
        status: "success",
        message: "Payment refunded successfully",
        data: payment,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Refund processing failed",
      },
      { status: 400 }
    );
  }
}
