import { createFileRoute } from "@tanstack/react-router";
import { LandingHubPage } from "@/components/LandingHubPage";

export const Route = createFileRoute("/merzouga-luxury-camp")({
  component: () => <LandingHubPage hubId="merzouga-luxury-camp" />,
});
