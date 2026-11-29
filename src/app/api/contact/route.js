
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

//export const runtime = "nodejs";

export async function POST(request) {
  try {
    // 1. Read request body
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid JSON request body.",
        },
        { status: 400 }
      );
    }

    // 2. Ensure request body is an object
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid form data.",
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = body;

    // 3. Validate required field types
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      (subject !== undefined && typeof subject !== "string")
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid form data.",
        },
        { status: 400 }
      );
    }

    // 4. Normalize submitted values
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanSubject = subject?.trim() || "";
    const cleanMessage = message.trim();

    // 5. Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !cleanName ||
      cleanName.length > 120 ||
      !emailPattern.test(cleanEmail) ||
      cleanEmail.length > 254 ||
      cleanSubject.length > 150 ||
      !cleanMessage ||
      cleanMessage.length > 5000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide valid form details.",
        },
        { status: 400 }
      );
    }

    // 6. Insert contact message into Neon PostgreSQL
    const contact = await prisma.contactMessage.create({
      data: {
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject || null,
        message: cleanMessage,
      },
    });

    // 7. Return successful response
    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry has been submitted successfully!",
        contactId: contact.id,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again later.",
      },
      { status: 500 }
    );
  }
}
