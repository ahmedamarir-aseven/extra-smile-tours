import { tours, type Tour } from "@/data/tours";
import { getCustomApiKey } from "@/services/aiTripPlanner";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  matchedTours?: Tour[];
}

// Compact catalog summary for Gemini system grounding
const CATALOG_GROUNDING = tours
  .map(
    (t) =>
      `• "${t.name}" (Slug: ${t.slug}) | Duration: ${t.duration} | Price from: ${t.from || "On request"} | Category: ${t.category} | Highlights: ${t.highlights.slice(0, 3).join(", ")}`
  )
  .join("\n");

/**
 * Intelligent Moroccan Travel Concierge Fallback (Offline or rate-limit safe)
 */
function getConciergeFallbackResponse(userMsg: string): { reply: string; matchedSlugs: string[] } {
  const lower = userMsg.toLowerCase();
  const matchedSlugs: string[] = [];

  if (lower.includes("agafay") || (lower.includes("desert") && (lower.includes("1 day") || lower.includes("short") || lower.includes("dinner")))) {
    matchedSlugs.push("marrakech-agafay");
    return {
      reply:
        "For a quick desert escape just 45 minutes from Marrakech, our **Agafay Desert Sunset & Dinner** is perfect! Enjoy sunset camel trekking, quad biking over stone dunes, and a magical 3-course dinner under the stars with live Gnawa music.",
      matchedSlugs,
    };
  }

  if (lower.includes("merzouga") || (lower.includes("sahara") && (lower.includes("3") || lower.includes("4") || lower.includes("dune") || lower.includes("erg chebbi")))) {
    matchedSlugs.push("marrakech-merzouga-3days");
    return {
      reply:
        "For towering golden sand dunes, our **3 Days Marrakech to Merzouga Desert Tour** is the ultimate classic. You'll cross the High Atlas, visit UNESCO Ait Ben Haddou, ride camels at sunset, and sleep in a luxury Berber tent with private en-suite bathroom.",
      matchedSlugs,
    };
  }

  if (lower.includes("chefchaouen") || lower.includes("blue")) {
    matchedSlugs.push("fes-chefchaouen");
    return {
      reply:
        "Chefchaouen, the Blue Pearl in the Rif Mountains, is pure magic. We organize private day trips and circuits with luxury Mercedes transport, giving you total freedom to wander the blue alleys and Spanish Mosque viewpoint at your own pace.",
      matchedSlugs,
    };
  }

  if (lower.includes("waterfall") || lower.includes("ouzoud")) {
    matchedSlugs.push("marrakech-ozoud");
    return {
      reply:
        "The **Ouzoud Waterfalls Day Trip** takes you to North Africa's highest 110-meter cascades. You'll see wild Barbary macaque monkeys, enjoy a scenic boat ride near the spray, and have lunch on riverside terraces.",
      matchedSlugs,
    };
  }

  if (lower.includes("family") || lower.includes("kids") || lower.includes("children")) {
    matchedSlugs.push("marrakech-ourika", "marrakech-agafay");
    return {
      reply:
        "For families, we recommend gentle drives like the **Ourika Valley Day Trip** or the **Agafay Desert Sunset**. Both feature short travel times, fun camel rides, and our patient, family-friendly private drivers.",
      matchedSlugs,
    };
  }

  // General warm Moroccan travel concierge response
  matchedSlugs.push("marrakech-agafay", "marrakech-merzouga-3days");
  return {
    reply:
      "Marhaba! I am Smily from Extra Smile Tours. We craft 100% private Moroccan journeys with luxury vehicles and licensed local guides. How many days are you planning, and what experiences are on your bucket list?",
    matchedSlugs,
  };
}

/**
 * Send a message to the AI Travel Concierge
 */
export async function sendAIChatMessage(
  history: ChatMessage[],
  userMessage: string
): Promise<{ reply: string; matchedTours: Tour[] }> {
  const apiKey = getCustomApiKey();

  // If no API key, use the curated concierge response
  if (!apiKey) {
    const fallback = getConciergeFallbackResponse(userMessage);
    const matchedTours = tours.filter((t) => fallback.matchedSlugs.includes(t.slug));
    return { reply: fallback.reply, matchedTours };
  }

  // Format conversation history for context
  const conversationContext = history
    .slice(-6)
    .map((m) => `${m.role === "user" ? "Client" : "Extra Smile Concierge"}: ${m.content}`)
    .join("\n");

  const systemInstruction = `You are Smily, lead private travel concierge at "Extra Smile Tours", a boutique Moroccan tour agency known for soulful, private VIP travel across Morocco.

COMPANY PROMISE & VALUES:
- Private VIP transport (modern air-conditioned 4x4s and Mercedes minivans).
- Professional, licensed Moroccan driver-guides (fluent in English, French, Spanish, Arabic).
- 100% customizable pace: clients can stop anytime for photos, viewpoints, or tea.
- High-end hospitality: handpicked boutique riads and luxury glamping desert camps.

OUR OFFICIAL TOURS CATALOG:
${CATALOG_GROUNDING}

RULES FOR YOUR RESPONSES:
1. Warm, knowledgeable, hospitable tone ("Marhaba!").
2. Answer the client's questions directly with genuine Moroccan insider expertise.
3. Be realistic about travel distances (e.g., Marrakech to Merzouga is 9-10 hours driving through the High Atlas, so advise minimum 3-4 days; Agafay is only 45 minutes from Marrakech for a quick desert experience).
4. Whenever you recommend one of our tours, ALWAYS include its exact tag like this: [TOUR:tour-slug-here] so our system can render an interactive booking card for the customer. You can recommend 1 or 2 relevant tours.
5. If the client asks in French, reply in French. If in Arabic, reply in Arabic. If in Spanish, reply in Spanish. Otherwise, reply in English.
6. LENGTH REQUIREMENT: Keep responses MEDIUM length and digestible (strictly 1 to 2 short paragraphs max, around 50 to 90 words). NEVER write overly long essays or giant walls of text. Be punchy, clear, friendly, and straight to the point.`;

  const prompt = `${systemInstruction}

CONVERSATION SO FAR:
${conversationContext}

Client: ${userMessage}
Smily:`;

  const candidateModels = [
    "gemini-3.1-flash-lite",
    "gemini-3-flash-preview",
    "gemini-2.5-pro",
  ];

  let rawReply: string | null = null;

  for (const model of candidateModels) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 350,
          },
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          rawReply = text;
          break;
        }
      }
    } catch {
      // try next model
    }
  }

  if (!rawReply) {
    const fallback = getConciergeFallbackResponse(userMessage);
    const matchedTours = tours.filter((t) => fallback.matchedSlugs.includes(t.slug));
    return { reply: fallback.reply, matchedTours };
  }

  // Extract [TOUR:slug] tags
  const tourRegex = /\[TOUR:([a-zA-Z0-9_-]+)\]/g;
  const extractedSlugs: string[] = [];
  let match: RegExpExecArray | null;

  while ((match = tourRegex.exec(rawReply)) !== null) {
    if (match[1] && !extractedSlugs.includes(match[1])) {
      extractedSlugs.push(match[1]);
    }
  }

  // Clean the tags from the user-facing text
  const cleanReply = rawReply.replace(/\[TOUR:([a-zA-Z0-9_-]+)\]/g, "").trim();

  // Find matched tour objects
  const matchedTours = tours.filter((t) => extractedSlugs.includes(t.slug));

  return {
    reply: cleanReply,
    matchedTours: matchedTours.slice(0, 3),
  };
}
