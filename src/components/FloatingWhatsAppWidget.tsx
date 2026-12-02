import { useState } from "react";
import { MessageCircle, X, Send, Sparkles, Clock, ShieldCheck } from "lucide-react";
import { useTranslation } from "@/services/i18n";
import { CONTACT_WA_NUMBER } from "@/data/contactInfo";

export function FloatingWhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState("");
  const { language } = useTranslation();

  const phone = CONTACT_WA_NUMBER;

  const quickPrompts = {
    EN: [
      "Hello! I want to plan a custom Morocco private tour.",
      "Are multi-day Sahara desert circuits available this month?",
      "Can you provide a price quote for a family trip?",
      "Do you provide private airport transfers from Marrakech/Casablanca?",
    ],
    FR: [
      "Bonjour ! Je souhaite organiser un circuit privé sur mesure au Maroc.",
      "Avez-vous des disponibilités pour le désert de Merzouga ce mois-ci ?",
      "Pouvez-vous me donner un devis pour un voyage en famille ?",
      "Proposez-vous des transferts aéroport privés VIP ?",
    ],
    ES: [
      "¡Hola! Deseo planificar un tour privado a medida por Marruecos.",
      "¿Tienen disponibilidad para el desierto de Merzouga este mes?",
      "¿Me pueden facilitar un presupuesto para un viaje familiar?",
      "¿Ofrecen traslados privados desde el aeropuerto?",
    ],
    AR: [
      "مرحباً! أود الاستفسار عن تنظيم رحلة سياحية خاصة في المغرب.",
      "هل تتوفر رحلات إلى صحراء مرزوكة هذا الشهر؟",
      "هل يمكنكم تزويدي بعرض سعر لرحلة عائلية؟",
      "هل توفرون خدمة الاستقبال والتوصيل الخاص من المطار؟",
    ],
  }[language] || [
    "Hello! I want to plan a custom Morocco private tour.",
    "Are multi-day Sahara desert circuits available this month?",
  ];

  const ui = {
    EN: {
      title: "Extra Smile Travel Concierge",
      reply: "Typically replies within 15 mins",
      greeting: "Salam & Welcome! How can we help you plan your Moroccan adventure?",
      subgreeting: "Pick a quick question below or type your customized message:",
      placeholder: "Type your message...",
      verified: "Official WhatsApp Business Verified",
    },
    FR: {
      title: "Conciergerie Extra Smile Travel",
      reply: "Répond généralement en 15 min",
      greeting: "Salam & Bienvenue ! Comment organiser votre aventure au Maroc ?",
      subgreeting: "Choisissez une question rapide ou écrivez votre message :",
      placeholder: "Écrivez votre message...",
      verified: "WhatsApp Business Officiel Vérifié",
    },
    ES: {
      title: "Asistencia Extra Smile Travel",
      reply: "Suele responder en 15 min",
      greeting: "¡Salam y Bienvenido! ¿Cómo podemos ayudarte con tu viaje a Marruecos?",
      subgreeting: "Elige una pregunta rápida o escribe tu mensaje:",
      placeholder: "Escribe tu mensaje...",
      verified: "WhatsApp Business Oficial Verificado",
    },
    AR: {
      title: "فريق خدمة Extra Smile Travel",
      reply: "الرد عادة خلال 15 دقيقة",
      greeting: "مرحباً بكم! كيف يمكننا مساعدتكم في التخطيط لرحلتكم إلى المغرب؟",
      subgreeting: "اختر سؤالاً سريعاً أدناه أو اكتب رسالتك الخاصة:",
      placeholder: "اكتب رسالتك هنا...",
      verified: "حساب واتساب للأعمال موثق رسمياً",
    },
  }[language] || {
    title: "Extra Smile Travel Concierge",
    reply: "Typically replies within 15 mins",
    greeting: "Salam & Welcome! How can we help you plan your Moroccan adventure?",
    subgreeting: "Pick a quick question below or type your customized message:",
    placeholder: "Type your message...",
    verified: "Official WhatsApp Business Verified",
  };

  const handleSend = (text: string) => {
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[110] flex flex-col items-end">
        <button
          onClick={() => setOpen((prev) => !prev)}
          aria-label={ui.title}
          title={ui.title}
          className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer ring-2 ring-emerald-500/20"
        >
          {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-6 h-6 fill-white/20" />}
        </button>

        {/* WhatsApp Popup Card */}
        {open && (
          <div className="absolute bottom-18 right-0 w-[90vw] sm:w-96 rounded-3xl bg-card border border-border/80 shadow-2xl p-5 text-foreground animate-fade-in space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold font-display text-sm">
                    ES
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-card" />
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight text-foreground">
                    {ui.title}
                  </h4>
                  <p className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{ui.reply}</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Greeting Box */}
            <div className="p-3.5 rounded-2xl bg-muted/50 border border-border/60 space-y-1 text-xs">
              <p className="font-medium text-foreground">
                {ui.greeting}
              </p>
              <p className="text-[11px] text-muted-foreground font-light">
                {ui.subgreeting}
              </p>
            </div>

            {/* Quick Prompt Pills */}
            <div className="space-y-1.5">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="w-full text-left p-2.5 rounded-xl border border-border/70 hover:border-emerald-500/60 bg-card hover:bg-emerald-500/5 text-xs text-foreground/90 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <span className="line-clamp-1 pr-2">{prompt}</span>
                  <Send className="w-3.5 h-3.5 text-muted-foreground group-hover:text-emerald-600 shrink-0 transition" />
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <div className="pt-2 flex items-center gap-2">
              <input
                type="text"
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && customMsg.trim()) {
                    handleSend(customMsg);
                  }
                }}
                placeholder={ui.placeholder}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-border/80 bg-background text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                onClick={() => {
                  if (customMsg.trim()) handleSend(customMsg);
                }}
                className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shrink-0 cursor-pointer shadow-xs"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            {/* Trust Guarantee Footer */}
            <div className="pt-2 border-t border-border/40 flex items-center justify-center gap-2 text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{ui.verified}</span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
