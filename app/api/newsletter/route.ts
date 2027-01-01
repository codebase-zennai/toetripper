import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json();
    const { form_type, ...submissionData } = formData;

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      return NextResponse.json({ success: true, message: "Enquiry recorded (simulated)" });
    }

    const params = new URLSearchParams();
    params.append("access_key", accessKey);
    params.append("name", submissionData.name || "Inquirer");
    params.append("email", submissionData.email || "User did not provide email");
    params.append("phone", submissionData.phone || "");
    params.append("destination", submissionData.destination || "");
    params.append("travelTiming", submissionData.travelTiming || "");
    params.append("travellers", submissionData.travellers || "");
    params.append("budget", submissionData.budget || "");
    params.append("message", submissionData.message || "");
    params.append("form_type", form_type || "general");
    params.append("subject", `New Inquiry (${form_type || "Website"}) from ${submissionData.name || "Website visitor"}`);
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
      { success: true, message: "Enquiry submitted successfully. We will be in touch shortly." },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal server error";
    console.error("Newsletter submission error:", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
