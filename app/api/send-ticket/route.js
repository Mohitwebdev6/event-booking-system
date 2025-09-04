import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { name, email, ticketId, tickets } = await req.json();
  console.log(name,email,ticketId,tickets)
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Your Ticket Confirmation",
    text: `Hello ${name},\n\nYour booking is confirmed.\nTicket ID: ${ticketId}\nNumber of Tickets: ${tickets}\n\nThank you for booking!`,
  };

  await transporter.sendMail(mailOptions);

  return NextResponse.json({ success: true });
}
