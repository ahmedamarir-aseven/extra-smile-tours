import { createFileRoute } from "@tanstack/react-router";
import { LandingHubPage } from "@/components/LandingHubPage";

export const Route = createFileRoute("/marrakech-desert-tours")({
  component: () => <LandingHubPage hubId="marrakech-desert-tours" />,
});
