import { NextRequest, NextResponse } from "next/server";
import { contactConfig } from "@/config/contactConfig";

export interface ContactRequestBody {
  name: string;
  email: string;
  company?: string;
  phone: string;
  service: string;
  budget?: string;
  message: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: ContactRequestBody = await req.json();

    // 1. Server-Side Validation
    const { name, email, company, phone, service, budget, message } = body;

    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Please provide your full name (minimum 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid work email address." },
        { status: 400 }
      );
    }

    if (!phone || phone.trim().length < 7) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid phone number." },
        { status: 400 }
      );
    }

    if (!service || service.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "Please select a service interested in." },
        { status: 400 }
      );
    }

    if (!message || message.trim().length < 10) {
      return NextResponse.json(
        { success: false, error: "Please enter a message with at least 10 characters." },
        { status: 400 }
      );
    }

    // Extract metadata
    const clientIp =
      req.headers.get("x-forwarded-for")?.split(",")[0] ||
      req.headers.get("x-real-ip") ||
      "Client IP logged";
    const userAgent = req.headers.get("user-agent") || "Browser";
    const submissionDate = new Date().toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "long",
      timeZone: "UTC",
    });

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

    // 2. Web3Forms Integration
    if (accessKey && accessKey !== "your_web3forms_access_key_here") {
      const formPayload = {
        access_key: accessKey,
        subject: `[New Enterprise Inquiry] ${service} - ${company || name}`,
        from_name: "Hyrops Contact Portal",
        to_email: contactConfig.emails.info,
        name: name.trim(),
        company: company?.trim() || "N/A",
        email: email.trim(),
        phone: phone.trim(),
        service: service.trim(),
        budget: budget?.trim() || "Not Specified",
        message: message.trim(),
        submission_date: `${submissionDate} (UTC)`,
        client_ip: clientIp,
        user_agent: userAgent,
        // Auto Confirmation Email Text to User
        autoresponse: `Thank you for contacting Hyrops IT Services.\n\nWe have received your inquiry regarding "${service}".\n\nOur senior engineering team will respond within 24 business hours.\n\nRegards,\nHyrops IT Services Team\n${contactConfig.emails.info}`,
      };

      const web3Response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formPayload),
      });

      const web3Data = await web3Response.json();

      if (!web3Response.ok || !web3Data.success) {
        console.error("Web3Forms Submission Error:", web3Data);
        return NextResponse.json(
          {
            success: false,
            error:
              web3Data.message ||
              "Failed to transmit message via email provider. Please try again or email info@hyrops.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          success: true,
          message: "Enquiry submitted successfully! A confirmation email has been dispatched.",
          data: {
            name,
            email,
            company,
            service,
            submissionDate,
          },
        },
        { status: 200 }
      );
    }

    // Fallback mode if WEB3FORMS_ACCESS_KEY is not configured in environment
    console.warn(
      "WEB3FORMS_ACCESS_KEY not configured. Simulating successful form delivery server-side."
    );

    return NextResponse.json(
      {
        success: true,
        simulated: true,
        message:
          "Enquiry received successfully! (Simulated mode: Set WEB3FORMS_ACCESS_KEY in .env to transmit live emails).",
        data: {
          name,
          email,
          company: company || "N/A",
          phone,
          service,
          budget: budget || "Not Specified",
          message,
          submissionDate,
          recipient: contactConfig.emails.info,
        },
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected server error occurred. Please try again later.",
      },
      { status: 500 }
    );
  }
}
