import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      message,
      company,
      delegates,
      attendees,
      groupSize,
      destination,
      eventLocation,
      travelDate,
      eventDate,
      travellers,
      budget,
      agreeContact,
      serviceType,
      appointmentDate,
      appointmentTime,
      appointmentType,
    } = body;

    if (!name || (!email && !phone)) {
      return NextResponse.json(
        { error: "Name and contact info (phone or email) are required" },
        { status: 400 }
      );
    }

    const finalLocation = eventLocation || destination;
    const finalDate = eventDate || travelDate;
    const finalCount = attendees || travellers || delegates || groupSize;
    const contactEmail = email || "inquiry@toetripper.com";

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      console.warn("WEB3FORMS_ACCESS_KEY is not configured, falling back to simulated success");
      return NextResponse.json({
        success: true,
        message: "Message received (simulated)",
      });
    }

    const formattedMessage = [
      `From: ${name}`,
      serviceType ? `Service: ${serviceType}` : "",
      phone ? `Phone / WhatsApp: ${phone}` : "",
      email ? `Email: ${email}` : "",
      company ? `Company / Organization: ${company}` : "",
      finalLocation ? `Destination / Event Location: ${finalLocation}` : "",
      finalDate ? `Travel Date / Month: ${finalDate}` : "",
      finalCount ? `Group Size / Headcount: ${finalCount}` : "",
      budget ? `Budget Range: ${budget}` : "",
      appointmentDate ? `Preferred Appointment Date: ${appointmentDate}` : "",
      appointmentTime ? `Preferred Time Slot: ${appointmentTime}` : "",
      appointmentType ? `Meeting Mode: ${appointmentType}` : "",
      agreeContact !== undefined ? `Agreed to contact: ${agreeContact ? "Yes" : "No"}` : "",
      "",
      "Requirement / Message:",
      message || "No additional message provided.",
    ]
      .filter(Boolean)
      .join("\n");

    const params = new URLSearchParams();
    params.append("access_key", accessKey);
    params.append("name", name);
    params.append("email", contactEmail);
    params.append("message", formattedMessage);
    const subject = serviceType
      ? `New ${serviceType} Inquiry: ${name}${company ? ` (${company})` : ""}`
      : finalLocation
      ? `New Inquiry for ${finalLocation}: ${name}`
      : `New Toe Tripper Inquiry from ${name}${company ? ` (${company})` : ""}`;
    params.append("subject", subject);
    params.append("from_name", "Toe Tripper Website");
    const adminEmail = process.env.ADMIN_EMAIL || "nikita@toetripper.com";
    params.append("to_email", adminEmail);

    const submissions = [
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      }),
    ];

    if (adminEmail.toLowerCase() !== "nikita@toetripper.com") {
      const paramsNikita = new URLSearchParams(params.toString());
      paramsNikita.set("to_email", "nikita@toetripper.com");
      submissions.push(
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: paramsNikita.toString(),
        })
      );
    }

    await Promise.allSettled(submissions);

    return NextResponse.json(
      { success: true, message: "Your enquiry has been received. Our team will contact you shortly." },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to send message";
    console.error("Contact API error:", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
