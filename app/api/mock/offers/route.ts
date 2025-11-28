import { NextResponse } from "next/server";

// Dummy offers data
const offers = [
  {
    id: "OFFER-001",
    title: "10% Off Coffee",
    description: "Get 10% discount on all coffee beverages",
    discountType: "percentage",
    discountValue: 10,
    code: "COFFEE10",
    minPurchase: 5.0,
    maxDiscount: 10.0,
    validFrom: new Date(Date.now() - 604800000).toISOString(),
    validUntil: new Date(Date.now() + 604800000).toISOString(),
    active: true,
    usageLimit: 100,
    usedCount: 24,
  },
  {
    id: "OFFER-002",
    title: "Buy 1 Get 1 Free Pastry",
    description: "Buy one pastry, get another one free",
    discountType: "bogo",
    discountValue: 100,
    code: "PASTRY21",
    minPurchase: 0.0,
    maxDiscount: 5.0,
    validFrom: new Date(Date.now() - 1209600000).toISOString(),
    validUntil: new Date(Date.now() + 1209600000).toISOString(),
    active: true,
    usageLimit: 50,
    usedCount: 18,
  },
  {
    id: "OFFER-003",
    title: "$2 Off Orders Over $15",
    description: "Get $2 discount on orders over $15",
    discountType: "flat",
    discountValue: 2,
    code: "SAVE2",
    minPurchase: 15.0,
    maxDiscount: 2.0,
    validFrom: new Date(Date.now() - 259200000).toISOString(),
    validUntil: new Date(Date.now() + 2592000000).toISOString(),
    active: true,
    usageLimit: 200,
    usedCount: 67,
  },
  {
    id: "OFFER-004",
    title: "Free Iced Coffee with Lunch",
    description: "Get a free iced coffee with any lunch order",
    discountType: "free_item",
    discountValue: 4.0,
    code: "LUNCH",
    minPurchase: 8.0,
    maxDiscount: 4.0,
    validFrom: new Date(Date.now() - 86400000).toISOString(),
    validUntil: new Date(Date.now() + 604800000).toISOString(),
    active: true,
    usageLimit: 75,
    usedCount: 12,
  },
  {
    id: "OFFER-005",
    title: "Weekend Special - 15% Off",
    description: "15% discount on all items during weekends",
    discountType: "percentage",
    discountValue: 15,
    code: "WEEKEND15",
    minPurchase: 0.0,
    maxDiscount: 20.0,
    validFrom: new Date(Date.now() - 604800000).toISOString(),
    validUntil: new Date(Date.now() + 2592000000).toISOString(),
    active: false,
    usageLimit: 150,
    usedCount: 98,
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Get all offers or filter by code
export async function GET(request: Request) {
  await delay(700);

  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const offer = offers.find((o) => o.code === code && o.active);

    if (!offer) {
      return NextResponse.json(
        {
          status: "error",
          message: `Offer code ${code} not found or expired`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        status: "success",
        message: "Offer retrieved successfully",
        data: offer,
      },
      { status: 200 }
    );
  }

  // Return all active offers
  const activeOffers = offers.filter((o) => o.active);

  return NextResponse.json(
    {
      status: "success",
      message: "Offers retrieved successfully",
      data: activeOffers,
      count: activeOffers.length,
    },
    { status: 200 }
  );
}

// Create new offer (admin only)
export async function POST(request: Request) {
  await delay(800);

  try {
    const body = await request.json();

    if (!body.title || !body.code || !body.discountType) {
      return NextResponse.json(
        {
          status: "error",
          message:
            "Missing required fields: title, code, discountType",
        },
        { status: 400 }
      );
    }

    const newOffer = {
      id: `OFFER-${(offers.length + 1).toString().padStart(3, "0")}`,
      title: body.title,
      description: body.description || "",
      discountType: body.discountType,
      discountValue: body.discountValue || 0,
      code: body.code.toUpperCase(),
      minPurchase: body.minPurchase || 0,
      maxDiscount: body.maxDiscount || 100,
      validFrom: body.validFrom || new Date().toISOString(),
      validUntil: body.validUntil || new Date(Date.now() + 2592000000).toISOString(),
      active: body.active !== false,
      usageLimit: body.usageLimit || 1000,
      usedCount: 0,
    };

    offers.push(newOffer);

    return NextResponse.json(
      {
        status: "success",
        message: "Offer created successfully",
        data: newOffer,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to create offer",
      },
      { status: 400 }
    );
  }
}
