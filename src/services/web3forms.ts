/**
 * Web3Forms API Service for Extra Smile Tours
 * Configured with form access key: 7e209af1-ed4d-479b-a759-5aedd7cf5966
 */

import { getAttributionParams } from "./attribution";

export const WEB3FORMS_ACCESS_KEY = "7e209af1-ed4d-479b-a759-5aedd7cf5966";

export interface ReservationPayload {
  tourName: string;
  tourSlug?: string;
  tourCategory?: string;
  tourDuration?: string;
  basePrice?: string;
  guestName: string;
  email: string;
  phone: string;
  travelDate: string;
  travelers: string;
  pickupLocation?: string;
  customizations?: Record<string, string | string[]>;
  specialNotes?: string;
  botcheck?: string;
}

export interface SubmissionResult {
  success: boolean;
  message: string;
}

export async function submitTourReservation(data: ReservationPayload): Promise<SubmissionResult> {
  try {
    // Format customized options into a readable summary for the email
    const customSummary = data.customizations
      ? Object.entries(data.customizations)
          .filter(([, val]) => {
            if (Array.isArray(val)) return val.length > 0;
            return Boolean(val);
          })
          .map(([key, val]) => {
            const formattedVal = Array.isArray(val) ? val.join(", ") : val;
            return `• ${key}: ${formattedVal}`;
          })
          .join("\n")
      : "Standard private itinerary (No special add-ons selected)";

    const emailSubject = `New Reservation: ${data.tourName} — ${data.guestName}`;

    const attribution = getAttributionParams();
    const attributionSummary = [
      attribution.landingPage ? `Landing: ${attribution.landingPage}` : null,
      attribution.utm_source ? `Source: ${attribution.utm_source}` : null,
      attribution.utm_medium ? `Medium: ${attribution.utm_medium}` : null,
      attribution.utm_campaign ? `Campaign: ${attribution.utm_campaign}` : null,
      attribution.utm_term ? `Keyword: ${attribution.utm_term}` : null,
      attribution.gclid ? `GCLID: ${attribution.gclid}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    const body: Record<string, unknown> = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: emailSubject,
      from_name: "Extra Smile Tours Website",
      replyto: data.email,
      
      // Reservation Details
      "Tour Name": data.tourName,
      "Tour Category": data.tourCategory || "Private Tour",
      "Tour Duration": data.tourDuration || "1 day",
      "Base Rate": data.basePrice || "On Request",
      "Travel Date": data.travelDate || "To be coordinated",
      "Party Size": data.travelers || "2 Travelers",
      
      // Guest Contact Information
      "Guest Full Name": data.guestName,
      "Email Address": data.email,
      "WhatsApp / Phone": data.phone,
      "Pick-up Location (Hotel/Riad/Airport)": data.pickupLocation || "Marrakech (Will advise)",
      
      // Customized Tour Options
      "Customized Tour Options": customSummary,
      
      // Special Notes
      "Special Notes / Preferences": data.specialNotes || "None",

      // Campaign Attribution (if arrived via Google Ads / UTM)
      ...(attributionSummary ? { "Campaign Attribution": attributionSummary } : {}),
      
      // Anti-spam Honeypot (must be empty)
      botcheck: data.botcheck || "",
    };

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const result = await response.json();

    if (response.ok && result.success) {
      return {
        success: true,
        message: result.message || "Reservation successfully received!",
      };
    } else {
      return {
        success: false,
        message: result.message || "Could not submit reservation. Please try again or message via WhatsApp.",
      };
    }
  } catch (error) {
    console.error("Web3Forms reservation submission error:", error);
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Network error occurred while sending your reservation.",
    };
  }
}
