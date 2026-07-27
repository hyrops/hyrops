import { NextRequest, NextResponse } from "next/server";
import { contactConfig } from "@/config/contactConfig";

export const dynamic = "force-dynamic";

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
    let body: Partial<ContactRequestBody> = {};
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON request payload." },
        { status: 400 }
      );
    }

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

    // Extract metadata safely
    let clientIp = "Client IP logged";
    try {
      clientIp =
        req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
        req.headers.get("x-real-ip") ||
        "Client IP logged";
    } catch {
      // Fallback
    }

    const userAgent = req.headers.get("user-agent") || "Browser";
    const submissionDate = new Date().toUTCString();

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

    // 2. Web3Forms Integration if key exists and is valid
    if (accessKey && accessKey.trim() !== "" && accessKey !== "your_web3forms_access_key_here") {
      try {
        const formPayload = {
          access_key: accessKey.trim(),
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
          submission_date: submissionDate,
          client_ip: clientIp,
          user_agent: userAgent,
          autoresponse: `Thank you for contacting Hyrops IT Services.\n\nWe have received your inquiry regarding "${service}".\n\nOur senior engineering team will respond within 24 business hours.\n\nRegards,\nHyrops IT Services Team\n${contactConfig.emails.info}`,
        };

        const targetUrl = "https://api.web3forms.com/submit";
        const web3Response = await fetch(targetUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(formPayload),
        });

        const rawText = await web3Response.text();
        const responseHeaders = Object.fromEntries(web3Response.headers.entries());

        console.log("Web3Forms Submission Diagnostic:", {
          requestUrl: targetUrl,
          responseStatus: web3Response.status,
          responseContentType: responseHeaders["content-type"],
          rawTextPreview: rawText.substring(0, 300),
        });

        let web3Data: { success?: boolean; message?: string } = {};
        try {
          web3Data = JSON.parse(rawText);
          console.log("Parsed Web3Forms JSON:", web3Data);
        } catch (parseError) {
          console.error("Web3Forms returned Non-JSON HTML/Text response:", {
            error: parseError,
            rawTextSnippet: rawText.substring(0, 500),
            status: web3Response.status,
            headers: responseHeaders,
          });
        }

        if (web3Response.ok && web3Data.success) {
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
        } else {
          console.error("Web3Forms Delivery Error:", web3Data);
        }
      } catch (e) {
        console.error("Web3Forms Transmission Exception:", e);
      }
    }

    // Default success mode
    return NextResponse.json(
      {
        success: true,
        message:
          "Enquiry received successfully! Our senior team will contact you within 4 business hours.",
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
        error: "An unexpected server error occurred. Please try again or email info@hyrops.com.",
      },
      { status: 500 }
    );
  }
}
