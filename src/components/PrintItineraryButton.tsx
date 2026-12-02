import { Printer, Download } from "lucide-react";
import { useTranslation } from "@/services/i18n";

export function PrintItineraryButton({
  variant = "pill",
}: {
  tourTitle?: string;
  variant?: "pill" | "button" | "hero";
}) {
  const { language } = useTranslation();
  const labels = {
    EN: { savePdf: "Save as PDF / Print", downloadPdf: "Download PDF" },
    FR: { savePdf: "Enregistrer PDF / Imprimer", downloadPdf: "Télécharger PDF" },
    ES: { savePdf: "Guardar PDF / Imprimir", downloadPdf: "Descargar PDF" },
    AR: { savePdf: "حفظ PDF / طباعة", downloadPdf: "تحميل PDF" },
  }[language];

  const handlePrint = () => {
    window.print();
  };

  if (variant === "button") {
    return (
      <button
        onClick={handlePrint}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border/80 hover:border-primary/80 bg-card hover:bg-muted text-xs font-semibold text-foreground shadow-2xs hover:shadow-xs transition-all cursor-pointer"
        title={labels.savePdf}
      >
        <Printer className="w-3.5 h-3.5 text-primary" />
        <span>{labels.savePdf}</span>
      </button>
    );
  }

  if (variant === "hero") {
    return (
      <button
        type="button"
        onClick={handlePrint}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/25 bg-white/15 hover:bg-white/25 backdrop-blur-md text-xs font-semibold text-white transition cursor-pointer shadow-xs whitespace-nowrap"
        title={labels.downloadPdf}
      >
        <Download className="w-3.5 h-3.5 text-primary shrink-0" />
        <span>{labels.downloadPdf}</span>
      </button>
    );
  }

  return (
    <button
      onClick={handlePrint}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/70 hover:border-primary/70 bg-card/80 text-[11px] font-semibold text-muted-foreground hover:text-foreground transition cursor-pointer"
      title={labels.downloadPdf}
    >
      <Download className="w-3.5 h-3.5 text-primary" />
      <span>{labels.downloadPdf}</span>
    </button>
  );
}
