export interface TourLocaleText {
  name: string;
  oneLiner?: string;
  blurb: string;
  highlights: string[];
  itinerary?: { activity: string; description: string }[];
  faqs?: { question: string; answer: string }[];
}

export interface LocalizedGuidebookContent {
  title: string;
  summary: string;
  introduction: string;
  sections: { heading: string; body: string }[];
  tipsTitle: string;
  tips: string[];
  recommendedTourNames?: Record<string, string>;
}

export interface LocaleContentBundle {
  tours: Record<string, TourLocaleText>;
  guidebooks: Record<string, LocalizedGuidebookContent>;
}
