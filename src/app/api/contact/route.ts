import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(req: Request) {
  try {
    const { name, phone, email, message } = await req.json();

    if (!name || !phone || !email || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const results = await Promise.allSettled([
      // 1. Admin ko mail
      transporter.sendMail({
        from: `"Alumica PVC World" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_EMAIL,
        replyTo: email,
        subject: `New Enquiry from ${name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><b>Name:</b> ${name}</p>
          <p><b>Phone:</b> ${phone}</p>
          <p><b>Email:</b> ${email}</p>
          <p><b>Message:</b> ${message}</p>
        `,
      }),
      // 2. User ko thank you mail
      transporter.sendMail({
        from: `"Alumica PVC World" <${process.env.SMTP_USER}>`,
        to: email,
        subject: "Thank you for contacting Alumica PVC World",
        html: `
          <h2>Thank you, ${name}!</h2>
          <p>We've received your message and our team will get back to you within 24 hours.</p>
          <p><b>Your message:</b> ${message}</p>
          <br/>
          <p>— Team Alumica PVC World</p>
        `,
      }),
    ]);

    const failed = results.filter((r) => r.status === "rejected");
    if (failed.length > 0) {
      console.error("Mail send failures:", failed);
    }

    // Agar admin mail bhi fail hua to hi error bolo, user mail fail hone par bhi
    // submission successful maan lo (lead miss nahi hona chahiye)
    if (results[0].status === "rejected") {
      return NextResponse.json({ error: "Failed to notify admin" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}