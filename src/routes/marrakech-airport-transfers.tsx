import { createFileRoute } from "@tanstack/react-router";
import { LandingHubPage } from "@/components/LandingHubPage";

export const Route = createFileRoute("/marrakech-airport-transfers")({
  component: () => <LandingHubPage hubId="marrakech-airport-transfers" />,
});
