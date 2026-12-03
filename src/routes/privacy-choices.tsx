import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalTitle } from "@/components/LegalPage";

export const Route = createFileRoute("/privacy-choices")({
  head: () => ({ meta: [{ title: legalTitle("privacy-choices") }] }),
  component: () => <LegalPage k="privacy-choices" />,
});
