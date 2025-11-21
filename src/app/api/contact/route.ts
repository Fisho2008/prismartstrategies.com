import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, organization, subject, message } = body ?? {};

    if (!fullName || !email || !subject || !message) {
      return NextResponse.json(
        { message: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_RECIPIENT_EMAIL;

    if (!apiKey || !recipient) {
      console.error("Missing RESEND_API_KEY or CONTACT_RECIPIENT_EMAIL");
      return NextResponse.json(
        { message: "Email service is not configured." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    await resend.emails.send({
      from: "PrismART Strategies <onboarding@resend.dev>",
      to: recipient,
      replyTo: email as string,
      subject: `PrismART Inquiry: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${
          organization
            ? `<p><strong>Organization:</strong> ${organization}</p>`
            : ""
        }
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br />")}</p>
      `,
    });

    return NextResponse.json({ message: "Message sent successfully." });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { message: "Unable to send message. Please try again soon." },
      { status: 500 }
    );
  }
}

