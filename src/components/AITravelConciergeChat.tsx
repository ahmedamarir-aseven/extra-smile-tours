import { useState, useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { buildWhatsAppUrl } from "@/data/contactInfo";
import {
  Send,
  Sparkles,
  Bot,
  User,
  MessageCircle,
  RotateCcw,
  Clock,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Compass,
} from "lucide-react";
import { sendAIChatMessage, type ChatMessage } from "@/services/aiChatService";
import type { Tour } from "@/data/tours";

const SUGGESTED_PROMPTS = [
  "What is the best 3-day desert tour from Marrakech?",
  "Agafay vs Merzouga: what is the difference?",
  "Recommend a relaxed 7-day family itinerary in Morocco",
  "Best day trips from Marrakech for scenery & photos",
  "Can we visit Fes and Chefchaouen in 4 days?",
];

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome-1",
  role: "assistant",
  content:
    "Marhaba! I am Smily, your personal travel concierge at Extra Smile Tours. Tell me what kind of journey you have in mind—how many days, who is traveling, or dream spots you want to visit? I'll find the best private route and tours for you!",
  timestamp: Date.now(),
};

interface Props {
  onSelectTour?: (tour: Tour) => void;
}

export function AITravelConciergeChat({ onSelectTour }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatScrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (chatScrollContainerRef.current) {
      chatScrollContainerRef.current.scrollTo({
        top: chatScrollContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || isTyping) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await sendAIChatMessage(messages, text);
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: response.reply,
        timestamp: Date.now(),
        matchedTours: response.matchedTours,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: "assistant",
          content:
            "I am currently organizing travel notes. You can also chat directly with our team on WhatsApp for immediate custom planning!",
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
  };

  // WhatsApp helper
  const latestUserQuery = [...messages].reverse().find((m) => m.role === "user")?.content || "";
  const whatsappUrl = buildWhatsAppUrl(
    `Hello Extra Smile Tours! I was chatting with Smily about: "${latestUserQuery || "Custom Morocco Trip"}". Can you help me finalize our private itinerary?`
  );

  return (
    <div className="flex flex-col h-[650px] sm:h-[700px] bg-white dark:bg-card rounded-2xl border border-[#EBE6DD] dark:border-border/80 overflow-hidden">
      {/* ── Chat Header ── */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#EBE6DD] dark:border-border/80 bg-stone-50/70 dark:bg-muted/30">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary-deep font-bold border border-primary/30">
              <Bot className="w-5 h-5 text-foreground" />
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-card" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-foreground">Smily — AI Travel Concierge</h3>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-primary/15 text-primary-deep">
                Live 24/7
              </span>
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Grounded in Extra Smile private tours & licensed guides</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            title="Reset conversation"
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-stone-200/60 dark:hover:bg-muted rounded-lg transition-colors cursor-pointer text-xs flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* ── Chat Messages ── */}
      <div
        ref={chatScrollContainerRef}
        className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-[#FAF8F5]/50 dark:bg-background/40"
      >
        {messages.map((m) => {
          const isUser = m.role === "user";
          return (
            <div
              key={m.id}
              className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4 text-foreground" />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[78%] space-y-3 ${
                  isUser ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    isUser
                      ? "bg-black text-white dark:bg-primary dark:text-black font-normal rounded-tr-xs"
                      : "bg-white dark:bg-card border border-[#EBE6DD] dark:border-border text-foreground rounded-tl-xs shadow-xs"
                  }`}
                >
                  <p className="whitespace-pre-line">{m.content}</p>
                </div>

                {/* ── Matched Tour Cards Embedded in Chat ── */}
                {!isUser && m.matchedTours && m.matchedTours.length > 0 && (
                  <div className="space-y-2 pt-1 w-full">
                    <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                      <Compass className="w-3 h-3 text-primary" />
                      <span>Recommended Tours from our Catalog:</span>
                    </p>
                    <div className="grid grid-cols-1 gap-2.5">
                      {m.matchedTours.map((tour) => (
                        <div
                          key={tour.slug}
                          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 bg-white dark:bg-card border border-[#EBE6DD] dark:border-border rounded-xl hover:border-primary/60 transition-all group"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={tour.image}
                              alt={tour.name}
                              className="w-14 h-14 rounded-lg object-cover shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-sm bg-primary/10 text-primary-deep">
                                  {tour.category}
                                </span>
                                <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {tour.duration}
                                </span>
                              </div>
                              <h4 className="text-xs sm:text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors mt-0.5">
                                {tour.name}
                              </h4>
                              {tour.from && (
                                <p className="text-xs text-muted-foreground">
                                  From <span className="font-bold text-foreground">{tour.from}</span>
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border">
                            <Link
                              to="/tours/$slug"
                              params={{ slug: tour.slug }}
                              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-muted text-foreground hover:bg-stone-200 transition-colors"
                            >
                              <span>View Tour</span>
                              <ExternalLink className="w-3 h-3" />
                            </Link>

                            {onSelectTour && (
                              <button
                                type="button"
                                onClick={() => onSelectTour(tour)}
                                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                              >
                                <span>Select</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-full bg-stone-200 dark:bg-muted flex items-center justify-center shrink-0 mt-0.5 text-foreground">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div className="flex gap-3 justify-start items-center">
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-foreground animate-spin" />
            </div>
            <div className="p-3.5 rounded-2xl bg-white dark:bg-card border border-[#EBE6DD] dark:border-border rounded-tl-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-stone-400 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-stone-400 animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-stone-400 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      {/* ── Suggested Prompt Chips ── */}
      {messages.length <= 2 && (
        <div className="px-4 py-2 border-t border-[#EBE6DD] dark:border-border/80 bg-stone-50/50 dark:bg-muted/10 overflow-x-auto no-scrollbar flex items-center gap-2">
          <span className="text-[11px] font-semibold text-muted-foreground shrink-0">Suggestions:</span>
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handleSendMessage(prompt)}
              className="text-xs bg-white dark:bg-card border border-stone-200 dark:border-border hover:border-primary px-3 py-1 rounded-full whitespace-nowrap text-foreground/80 hover:text-foreground transition-colors cursor-pointer shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* ── Chat Input Area ── */}
      <div className="p-3 sm:p-4 border-t border-[#EBE6DD] dark:border-border/80 bg-white dark:bg-card">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your travel questions or dream itinerary..."
            disabled={isTyping}
            className="flex-1 bg-stone-50 dark:bg-muted/40 border border-stone-200 dark:border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          />

          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="h-10 px-4 rounded-xl bg-primary text-primary-foreground font-semibold text-sm flex items-center justify-center gap-1.5 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0"
          >
            <span>Send</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="mt-2.5 flex items-center justify-between text-[11px] text-muted-foreground px-1">
          <span>AI answers in English, Français, العربية, or Español</span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            <MessageCircle className="w-3 h-3" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
