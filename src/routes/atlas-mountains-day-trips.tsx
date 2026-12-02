import { createFileRoute } from "@tanstack/react-router";
import { LandingHubPage } from "@/components/LandingHubPage";

export const Route = createFileRoute("/atlas-mountains-day-trips")({
  component: () => <LandingHubPage hubId="atlas-mountains-day-trips" />,
});
