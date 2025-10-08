import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: "Missing required fields: email" },
        { status: 400 }
      );
    }

    const data = await resend.emails.send({
      from: `waitlist@${process.env.RESEND_EMAIL_DOMAIN}`,
      to: "miaorunkun@gmail.com",
      subject: "New Waitlist Signup",
      html: `<p>A new user has signed up for the waitlist with email: ${email}.</p>`,
    });

    return NextResponse.json({ data });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
