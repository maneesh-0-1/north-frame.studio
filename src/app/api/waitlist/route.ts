import { NextResponse } from "next/server";
import { Resend } from "resend";

// Initialize Resend with the API key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    // Send the email using Resend
    const data = await resend.emails.send({
      from: "Northframe Waitlist <onboarding@resend.dev>", // This uses Resend's testing domain
      to: "maneesh.musunuru@gmail.com", // This sends the email to you
      subject: "New Waitlist Signup: Northframe Digital",
      html: `
        <h2>New Waitlist Signup</h2>
        <p>You have a new subscriber for the Northframe Digital waitlist!</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
      `,
    });

    return NextResponse.json(
      { message: "Successfully added to waitlist", data },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
