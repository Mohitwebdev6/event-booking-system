import Razorpay from "razorpay";
import { NextResponse } from "next/server";

export async function POST(req) {
  const body = await req.json();
  const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

  const amount = body.tickets * 10000; // ₹100 per ticket (in paise)

  const options = {
    amount,
    currency: "INR",
    receipt: "receipt_" + Date.now(),
  };

  const order = await razorpay.orders.create(options);
  return NextResponse.json(order);
}
